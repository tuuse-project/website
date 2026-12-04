// Gallery widget for Decap CMS 3.x
// Value: array of paths ["/images/events/1.jpg", "/images/events/2.jpg"]

(function () {
  var h = window.h;
  var createClass = window.createClass;

  function toArray(v) {
    if (!v) return [];
    if (typeof v.toJS === "function") v = v.toJS();
    if (typeof v === "string") return v ? [v] : [];
    return Array.isArray(v) ? v.filter(Boolean) : [];
  }

  function fileName(path) {
    var name = String(path).split("?")[0].split("/").pop();

    try {
      return decodeURIComponent(name);
    } catch (e) {
      return name;
    }
  }

  function extractUrl(asset) {
    if (!asset) return "";
    if (typeof asset === "string") return asset;
    if (asset.url) return String(asset.url);
    if (typeof asset.toString === "function") {
      var str = String(asset.toString());
      if (str && str !== "[object Object]") return str;
    }
    return "";
  }

  // Thumbnail (only for main gallery and preview)
  var Thumb = createClass({
    getInitialState: function () {
      return { src: "" };
    },

    componentDidMount: function () {
      this._tries = 0;
      this.resolve();
    },

    componentDidUpdate: function (prev) {
      if (prev.path !== this.props.path) {
        this._tries = 0;
        this.setState({ src: "" });
        this.resolve();
      } else if (!this.state.src && !this._t) {
        this.resolve();
      }
    },

    componentWillUnmount: function () {
      this._dead = true;
      clearTimeout(this._t);
    },

    callGetAsset: function (path, field) {
      if (typeof this.props.getAsset !== "function") return null;

      try {
        var res = this.props.getAsset(path, field);
        if (res) return res;
      } catch (e) {}

      try {
        return this.props.getAsset(path);
      } catch (e2) {
        return null;
      }
    },

    resolve: function () {
      var self = this;
      var path = this.props.path;
      this._t = null;

      if (!path) return;

      function apply(asset) {
        if (self._dead || self.props.path !== path) return;

        var url = extractUrl(asset);

        if (url) {
          if (url !== self.state.src) {
            self.setState({ src: url });
          }
        } else if (self._tries < 20) {
          self._tries++;
          self._t = setTimeout(function () {
            self.resolve();
          }, 250);
        } else {
          // Если ассет ещё не готов, пробуем прямой путь (для уже существующих в репозитории файлов)
          if (self.state.src !== path) {
            self.setState({ src: path });
          }
        }
      }

      var asset = this.callGetAsset(path, this.props.field);

      if (asset && typeof asset.then === "function") {
        asset.then(
          function (resolved) {
            apply(resolved);
          },
          function () {
            apply(null);
          }
        );
      } else {
        apply(asset);
      }
    },

    render: function () {
      var self = this;

      return h("img", {
        src: this.state.src || undefined,
        alt: fileName(this.props.path),
        draggable: false,
        onError: function () {
          // Если blob/путь не загрузился, пробуем прямой path один раз
          if (self.props.path && self.state.src !== self.props.path) {
            self.setState({ src: self.props.path });
          }
        },
        style: {
          width: "100%",
          height: "110px",
          objectFit: "cover",
          display: "block",
          borderRadius: "4px",
          background: "#eee",
        },
      });
    },
  });

  var GalleryControl = createClass({
    getInitialState: function () {
      return {
        controlID: "gallery-" + Math.random().toString(36).slice(2),
        dragIndex: null,
        overIndex: null,
        librarySearch: "",
      };
    },

    shouldComponentUpdate: function () {
      return true;
    },

    componentDidMount: function () {
      this.consumeMedia();
    },

    componentDidUpdate: function () {
      this.consumeMedia();
    },

    // Consume selected media from Decap
    consumeMedia: function () {
      var id = this.state.controlID;
      var paths = this.props.mediaPaths;
      var next = paths && paths.get && paths.get(id);

      if (!next) return;

      var added = toArray(next);
      var current = toArray(this.props.value);

      var merged = current.concat(
        added.filter(function (p) {
          return current.indexOf(p) === -1;
        })
      );

      if (merged.length !== current.length) {
        this.props.onChange(merged);
      }

      if (this.props.onRemoveInsertedMedia) {
        this.props.onRemoveInsertedMedia(id);
      }
    },

    // Open Decap media library
    openLibrary: function () {
      this.props.onOpenMediaLibrary({
        controlID: this.state.controlID,
        forImage: true,
        value: toArray(this.props.value),
        allowMultiple: true,
        config: this.props.mediaLibraryFieldOptions,
        field: this.props.field,
      });
    },

    removeAt: function (index) {
      var arr = toArray(this.props.value);
      arr.splice(index, 1);
      this.props.onChange(arr);
    },

    clearAll: function () {
      this.props.onChange([]);
    },

    move: function (from, to) {
      var arr = toArray(this.props.value);

      if (from === to || from == null || to == null) return;
      if (from < 0 || from >= arr.length || to < 0 || to >= arr.length) return;

      var item = arr.splice(from, 1)[0];
      arr.splice(to, 0, item);

      this.props.onChange(arr);
    },

    render: function () {
      var self = this;
      var images = toArray(this.props.value);

      var btn = {
        border: "1px solid #ccc",
        background: "#fff",
        borderRadius: "4px",
        padding: "4px 8px",
        cursor: "pointer",
        fontSize: "12px",
      };

      // Search filter (only counts matching filenames, no images rendered here)
      var search = (this.state.librarySearch || "").toLowerCase().trim();

      var matchedCount = images.filter(function (path) {
        return fileName(path).toLowerCase().indexOf(search) !== -1;
      }).length;

      return h(
        "div",
        {
          className: "tuuse-gallery",
          id: this.props.forID,
        },

        // Toolbar
        h(
          "div",
          {
            style: {
              display: "flex",
              gap: "8px",
              alignItems: "center",
              flexWrap: "wrap",
            },
          },

          h(
            "button",
            {
              type: "button",
              onClick: this.openLibrary,
              style: Object.assign({}, btn, {
                background: "#3a69c7",
                color: "#fff",
                border: "none",
                padding: "8px 14px",
                fontSize: "14px",
              }),
            },
            images.length ? "Добавить фото" : "Выбрать / загрузить фото"
          ),

          images.length
            ? h(
                "button",
                {
                  type: "button",
                  onClick: this.clearAll,
                  style: btn,
                },
                "Очистить всё"
              )
            : null,

          images.length
            ? h(
                "span",
                {
                  style: {
                    fontSize: "12px",
                    color: "#666",
                  },
                },
                images.length + " шт. · перетаскивайте для смены порядка"
              )
            : null
        ),

        // Floating search panel (without photo thumbnails)
        h(
          "div",
          {
            style: {
              marginTop: "12px",
              padding: "8px",
              borderRadius: "6px",
              position: "fixed",
              top: "12px",
              left: "12px",
              zIndex: "999",
              backgroundColor: "rgba(40, 40, 40, 0.78)",
              backdropFilter: "blur(4px)",
              width: "260px",
              maxWidth: "calc(100vw - 24px)",
              boxSizing: "border-box",
            },
          },

          h("input", {
            type: "text",
            placeholder: "Поиск фотографий...",
            value: this.state.librarySearch,

            onChange: function (e) {
              self.setState({
                librarySearch: e.target.value,
              });
            },

            style: {
              width: "100%",
              boxSizing: "border-box",
              padding: "6px 8px",
              marginBottom: "6px",
              border: "1px solid #aaa",
              borderRadius: "4px",
              fontSize: "12px",
              background: "#fff",
              color: "#222",
            },
          }),

          h(
            "div",
            {
              style: {
                fontSize: "12px",
                color: "#fff",
              },
            },
            images.length
              ? (search
                  ? "Найдено: " + matchedCount + " / " + images.length
                  : "Всего фото: " + images.length)
              : "Фотографий пока нет"
          )
        ),

        // Main gallery
        h(
          "div",
          {
            style: {
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(130px, 1fr))",
              gap: "10px",
              marginTop: "14px",
            },
          },

          images.map(function (path, index) {
            var isOver =
              self.state.overIndex === index &&
              self.state.dragIndex !== null &&
              self.state.dragIndex !== index;

            return h(
              "div",
              {
                key: index + "-" + path,
                draggable: true,

                onDragStart: function (e) {
                  e.dataTransfer.effectAllowed = "move";

                  try {
                    e.dataTransfer.setData("text/plain", String(index));
                  } catch (err) {}

                  self.setState({
                    dragIndex: index,
                  });
                },

                onDragOver: function (e) {
                  e.preventDefault();

                  if (self.state.overIndex !== index) {
                    self.setState({
                      overIndex: index,
                    });
                  }
                },

                onDrop: function (e) {
                  e.preventDefault();

                  self.move(self.state.dragIndex, index);

                  self.setState({
                    dragIndex: null,
                    overIndex: null,
                  });
                },

                onDragEnd: function () {
                  self.setState({
                    dragIndex: null,
                    overIndex: null,
                  });
                },

                style: {
                  position: "relative",
                  cursor: "grab",
                  opacity: self.state.dragIndex === index ? 0.4 : 1,
                  outline: isOver ? "2px solid #3a69c7" : "none",
                  borderRadius: "4px",
                },
              },

              h(Thumb, {
                path: path,
                getAsset: self.props.getAsset,
                field: self.props.field,
              }),

              h(
                "div",
                {
                  title: fileName(path),
                  style: {
                    marginTop: "4px",
                    fontSize: "11px",
                    lineHeight: "1.3",
                    color: "#666",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  },
                },
                fileName(path)
              ),

              h(
                "span",
                {
                  style: {
                    position: "absolute",
                    left: "6px",
                    top: "6px",
                    background: "rgba(0,0,0,.6)",
                    color: "#fff",
                    fontSize: "11px",
                    borderRadius: "10px",
                    padding: "1px 7px",
                  },
                },
                String(index + 1)
              ),

              h(
                "button",
                {
                  type: "button",
                  title: "Удалить",

                  onClick: function () {
                    self.removeAt(index);
                  },

                  style: {
                    position: "absolute",
                    right: "6px",
                    top: "6px",
                    width: "24px",
                    height: "24px",
                    border: "none",
                    borderRadius: "50%",
                    background: "rgba(0,0,0,.65)",
                    color: "#fff",
                    cursor: "pointer",
                    lineHeight: "24px",
                    padding: 0,
                    fontSize: "14px",
                  },
                },
                "×"
              )
            );
          })
        )
      );
    },
  });

  // Preview pane
  var GalleryPreview = createClass({
    render: function () {
      var self = this;

      return h(
        "div",
        {
          style: {
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "8px",
          },
        },

        toArray(this.props.value).map(function (path, index) {
          return h(Thumb, {
            key: index + "-" + path,
            path: path,
            getAsset: self.props.getAsset,
            field: self.props.field,
          });
        })
      );
    },
  });

  CMS.registerWidget("gallery", GalleryControl, GalleryPreview);
})();
