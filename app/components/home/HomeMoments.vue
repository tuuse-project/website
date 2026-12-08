 <script setup lang="ts">
import { ArrowUpRight } from 'lucide-vue-next'


defineProps<{
    data: Object
}>()
</script>
<template>
 <section v-if="data.gallery?.length" id="gallery" class="gallery">
    <div class="gallery__header">
      <div>
        <h2>

          MOMENTS<span>.</span>
        </h2>
      </div>
      <p>
        A collection of memories, people
        and experiences that bring us together.
      </p>

    </div>

    <div class="gallery__grid">

      <div v-for="(image, index) in data.gallery" :key="index" class="gallery__item"
        :class="`gallery__item--${(index % 3) + 1}`">

        <img :src="image" :alt="`TUUSE experience ${index + 1}`" loading="lazy" />

        <span class="gallery__number">
          {{ String(index + 1).padStart(2, '0') }}
        </span>

      </div>

    </div>

  </section>
</template>
<style scoped>


/* ========================================
   GALLERY
======================================== */

.gallery {
  padding: 140px 10%;
  background: #080808;
}

.gallery__header {
  display: flex;
  justify-content: space-between;
  align-items: end;
  gap: 40px;
  margin-bottom: 60px;
}

.gallery__header h2 {
  font-size: clamp(55px, 8vw, 110px);
  line-height: 0.85;
  letter-spacing: -0.085em;
  margin: 0;
  text-transform: uppercase;
}

.gallery__header h2 span {
  color: #777;
}

.gallery__header>p {
  color: #888;
  max-width: 300px;
  font-size: 13px;
  line-height: 1.8;
}

.gallery__grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 15px;
}

.gallery__item {
  position: relative;
  overflow: hidden;
  background: #171717;
  aspect-ratio: 16 / 10;
}

.gallery__item--2 {
  aspect-ratio: 16 / 12;
}

.gallery__item--3 {
  aspect-ratio: 16 / 9;
}

.gallery__item img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.7s;
}

.gallery__item:hover img {
  transform: scale(1.04);
}

.gallery__number {
  position: absolute;
  bottom: 15px;
  left: 18px;
  font-size: 10px;
  letter-spacing: 2px;
  color: white;
}


@media (max-width: 768px) {

 

  .gallery {
    padding: 90px 7%;
  }

  .gallery__header {
    flex-direction: column;
    align-items: start;
    gap: 20px;
  }

  .gallery__grid {
    grid-template-columns: 1fr;
  }

  .gallery__item,
  .gallery__item--2,
  .gallery__item--3 {
    aspect-ratio: 4 / 3;
  }
}

</style>