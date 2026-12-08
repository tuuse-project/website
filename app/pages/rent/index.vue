
<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { ArrowUpRight } from 'lucide-vue-next'
import Input from '~/components/Input.vue'
import RentHero from '~/components/rent/RentHero.vue'
import RentStages from '~/components/rent/RentStages.vue'
import RentContact from '~/components/rent/RentContact.vue'
definePageMeta({
  layout: 'landing'
})

// ========================================
// CONFIG
// ========================================


useHead({
  title: 'Rent',

  meta: [
    {
      name: 'description',
      content: 'Discover events and experiences in your city.'
    }
  ]
})

</script>

<template>
    <RentHero />
    <hr class="divider">
    <RentStages />
    <RentContact/>

<!-- 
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

    </section> -->



</template>
<style scoped>




.divider {
  transform: rotate(1deg) scaleX(300%);
  width: 100%;
  position: relative;
  z-index: 10;
  opacity: 0.4
}

</style>

