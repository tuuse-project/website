<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { ArrowUpRight } from 'lucide-vue-next'
import Input from '~/components/Input.vue'
import HomeHero from '~/components/home/HomeHero.vue'
import HomeMoments from '~/components/home/HomeMoments.vue'
import HomeEvents from '~/components/home/HomeEvents.vue'
import HomeAbout from '~/components/home/HomeAbout.vue'
definePageMeta({
  layout: 'landing'
})

// ========================================
// CONFIG
// ========================================

const API_URL = 'http://localhost:8787'

interface EventItem {
  id: string
  slug: string
  title: string
  description: string
  cover: string
  date: string
  time?: string
  location: string
  ticketUrl?: string
  ticketType?: string
  price?: number
  currency?: string
  status: string
}

interface HomePage {
  hero?: {
    eyebrow?: string
    title?: string
    description?: string
    image?: string
    buttonText?: string
    buttonUrl?: string
  }
  gallery?: string[]
  about?: {
    eyebrow?: string
    title?: string
    description?: string
    image?: string
  }
  presale?: {
    enabled?: boolean
    event?: string
  }
}

// ========================================
// CMS DATA
// ========================================

const { data: rawPage } = await useAsyncData(
  'home',
  () => queryCollection('pages')
    .where('stem', '=', 'pages/home')
    .first()
)

const pageData = computed<HomePage>(() => {
  const page = rawPage.value as any

  return page?.meta ?? page ?? {}
})

// ========================================
// EVENTS
// ========================================

const { data: events } = await useAsyncData(
  'events',
  () => queryCollection('events')
    .where('status', '=', 'published')
    .order('date', 'DESC')
    .all()
)

const publishedEvents = computed<EventItem[]>(() => {
  return (events.value ?? []) as unknown as EventItem[]
})

// ========================================
// FORM
// ========================================


// ========================================
// SEO
// ========================================

useHead({
  title: 'The Unity of Universe Space Events',

  meta: [
    {
      name: 'description',
      content: 'Discover events and experiences in your city.'
    }
  ]
})

</script>

<template>

  <HomeHero :data="pageData.hero" />
  <hr class="divider">
  <HomeAbout :data="pageData.about"/>
  <hr class="divider divider--hero-galery">
  <HomeMoments :data="pageData" />
  <hr class="divider">
  <HomeEvents :events="publishedEvents" />
  



  <!-- ================================== -->
  <!-- JOIN -->
  <!-- ================================== -->

  <!--  -->



</template>


<style scoped>
/* ========================================
   GENERAL
======================================== */

.home {
  background: #080808;
  color: #fff;
  min-height: 100vh;
  font-family: inherit;
}

.eyebrow {
  display: block;
  font-size: 11px;
  letter-spacing: 3px;
  color: #aaa;
  margin-bottom: 28px;
  text-transform: uppercase;
}

.text-link {
  display: inline-block;
  color: white;
  text-decoration: none;
  font-size: 11px;
  letter-spacing: 2px;
  border-bottom: 1px solid #666;
  padding-bottom: 12px;
  margin-top: 30px;
}




.divider {
  transform: rotate(1deg) scaleX(300%);
  width: 100%;
  position: relative;
  z-index: 10;
  opacity: 0.4
}

.divider--hero-galery {
  transform: rotate(-1deg) scaleX(300%);
}

</style>
