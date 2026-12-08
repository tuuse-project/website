<script setup lang="ts">
defineProps<{
  data: any
}>()
</script>
<template>
    <section id="about" class="about">

    <div class="about__container">

      <div class="about-image">

        <img :src="data.image" :alt="data.title || 'About TUUSE'" loading="lazy" />

      </div>

      <div class="about-content">
        <h2>
          {{ data.title }}
        </h2>



        <MDC :value="data.description" />

      </div>

    </div>

  </section> 
</template>
<style scoped>

.about {
  padding: 150px 10%;
  position: relative;
  z-index: 2;
  background: #080808;
}

.about__container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;
  gap: 100px;
  
  max-width: 1400px;
  margin: 0 auto;
}

.about-image {
  overflow: hidden;
  aspect-ratio: 4 / 5;
  background: #171717;
}

.about-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.7s;
}

.about-image:hover img {
  transform: scale(1.04);
}

.about-content h2 {
  font-size: clamp(42px, 6vw, 85px);
  line-height: 0.95;
  letter-spacing: -0.06em;
  text-transform: uppercase;
  margin: 0 0 35px;
}

.about-content p {
  color: #999;
  line-height: 2.5;
  font-size: 16px;
  
  max-width: 450px;
}


@media (max-width: 768px) {

  .about {
    padding: 90px 7%;
  }

  .about__container {
    grid-template-columns: 1fr;
    gap: 45px;
  }

  .about-image {
    aspect-ratio: 5 / 4;
  }

  .about-content h2 {
    font-size: 60px;
  }
}
</style>