<template>
    <section id="join" class="join">



    <h2>
      LET'S MAKE<br />
      MEMORIES.
    </h2>

    <NuxtLink href="/join" class="primary-button join-button">
      <div class="join-button--tl"></div>
      <div class="join-button--tr"></div>
      <div class="join-button--bl"></div>
      <div class="join-button--br"></div>
      BE PART OF IT
      <ArrowUpRight />
    </NuxtLink>

  </section>
</template>
<style scoped>

.join {
  min-height: 520px;
  background: #fff;
  color: #080808;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 80px 20px;
}

.join .eyebrow {
  color: #333;
}

.join h2 {
  font-size: clamp(60px, 10vw, 130px);
  line-height: 0.85;
  letter-spacing: -0.08em;
  margin: 0 0 45px;
}

.join .primary-button {

  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  gap: .5rem;

  padding: 17px 21px;

  background: #00000000;
  color: #000000;

  font-size: 10px;
  font-weight: 800;
  letter-spacing: 1px;
  text-transform: uppercase;
  text-decoration: none;
  position: relative;

  transition: .3s ease;
}


.join-button--bl,
.join-button--br,
.join-button--tl,
.join-button--tr {
  position: absolute;
  content: ' ';
  width: 1rem;
  height: 1rem;
  border: solid 2px rgb(0, 0, 0);
  transition: all 0.3s ease-in-out;
}

.join-button--tl {
  top: 0;
  left: 0;
  border-bottom: none;
  border-right: none;
}

.join-button--tr {
  top: 0;
  right: 0;
  border-bottom: none;
  border-left: none;
}

.join-button--bl {
  bottom: 0;
  left: 0;
  border-top: none;
  border-right: none;
}

.join-button--br {
  bottom: 0;
  right: 0;
  border-top: none;
  border-left: none;
}

.join .primary-button:hover {
  background: #000000;
  color: white;
}

.join-button:hover .join-button--br {
  transform: translate(4px, 4px)
}

.join-button:hover .join-button--tr {
  transform: translate(4px, -4px);
}

.join-button:hover .join-button--tl {
  transform: translate(-4px, -4px);
}

.join-button:hover .join-button--bl {
  transform: translate(-4px, 4px);
}


.join {
  position: relative
}

.join::before {
  content: " ";
  width: 100%;
  height: 5rem;
  position: absolute;
  top: 0;
  left: 0;
  transform: rotate(1deg) scaleX(300%) translateY(-60%);
  background-color: rgb(255, 255, 255);
  z-index: 20
}


@media (max-width: 768px) {


  .join {
    min-height: 400px;
  }


}
</style>