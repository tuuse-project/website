<script setup lang="ts">
import { ArrowUpRight } from 'lucide-vue-next'
defineProps<{
    events: any[]
}>()

const formatDate = (date: string) => {
  return new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  }).format(new Date(date)).toUpperCase()
}


</script>
<template>
      <section v-if="events.length" id="events" class="home-events">

    <div class="home-events__header">

      <div>
        <!-- <span class="home-events__eyebrow">EVENTS</span> -->
        <h2>
          Last events<span>.</span>
        </h2>
      </div>

      <p>
        Discover upcoming experiences,
        unforgettable nights and moments worth remembering.
      </p>

    </div>

    <div class="home-events__grid">

      <NuxtLink v-for="event in events.slice(0, 2)" :key="event.id" :to="`/events/${event.slug}`"
        class="home-event group">

        <div class="home-event__image">

          <img :src="event.meta.afishe" :alt="event.title"
            class="z-index-[2] w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 blur-md"
            loading="lazy">
          <img :src="event.meta.afishe" :alt="event.title"
            class="z-index-[3] absolute top-0 left-[50%] transform-[translateX(-50%)] h-full object-cover transition-transform duration-700 group-hover:scale-90"
            loading="lazy">

          <span class="home-event__date">
            {{ formatDate(event.date) }}
          </span>

          <span class="home-event__arrow">
            <ArrowUpRight :size="22" />
          </span>

        </div>

        <div class="home-event__content">

          <div>
            <h3>{{ event.title }}</h3>
            <p>{{ event.description }}</p>
          </div>



        </div>

        <div class="home-event__line"></div>

      </NuxtLink>

    </div>

    <div class="home-events__footer">

      <NuxtLink to="/events">
        EXPLORE ALL EVENTS
        <ArrowUpRight :size="17" />
      </NuxtLink>

    </div>

  </section>
</template>
<style scoped>


.home-events {
 padding: 140px 10%;

  background: #080808;
}

.home-events__header {
  display: flex;
  justify-content: space-between;
  align-items: end;
  gap: 30px;
  margin-bottom: 45px;
}

.home-events__eyebrow {
  font-size: 10px;
  letter-spacing: .25em;
  color: #777;
}

.home-events__header h2 {
  font-size: clamp(48px, 8vw, 90px);
  font-weight: 700;
  letter-spacing: -.07em;
  line-height: 1;
  margin-top: 15px;
}

.home-events__header h2 span {
  color: #666;
}

.home-events__header p {
  max-width: 300px;
  font-size: 13px;
  line-height: 1.7;
  color: #777;
  text-align: right;
}

.home-events__grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 28px;
}

.home-event {
  display: block;
  color: white;
  text-decoration: none;
}

.home-event__image {
  position: relative;
  aspect-ratio: 16 / 10;
  overflow: hidden;

}

/* .home-event__image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform .8s ease;
} */

.home-event__date {
  position: absolute;
  top: 18px;
  left: 18px;
  padding: 10px 14px;
  background: rgba(0, 0, 0, .7);
  backdrop-filter: blur(10px);
  font-size: 10px;
  letter-spacing: .12em;
}

.home-event__arrow {
  position: absolute;
  right: 18px;
  bottom: 18px;
  width: 44px;
  height: 44px;
  border: 1px solid rgba(255, 255, 255, .5);
  border-radius: 50%;
  display: grid;
  place-items: center;
  transition: .3s;
}

.home-event:hover .home-event__arrow {
  background: white;
  color: black;
}

.home-event__content {
  display: flex;
  justify-content: space-between;
  gap: 20px;
  padding: 22px 0;
}

.home-event__content h3 {
  font-size: 24px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: -.04em;
}

.home-event__content p {
  margin-top: 10px;
  max-width: 450px;
  font-size: 13px;
  line-height: 1.6;
  color: #777;
}

.home-event__link {
  color: #777;
}

.home-event__line {
  height: 1px;
  background: #292929;
  transition: background .3s;
}

.home-event:hover .home-event__line {
  background: #888;
}

.home-events__footer {
  display: flex;
  justify-content: flex-end;
  margin-top: 35px;
}

.home-events__footer a {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 11px;
  letter-spacing: .15em;
  color: white;
  text-decoration: none;
}

@media (max-width: 768px) {
  .home-events {
    margin: 80px auto;
    padding: 0 18px;
  }

  .home-events__header {
    flex-direction: column;
    align-items: flex-start;
  }

  .home-events__header p {
    text-align: left;
  }

  .home-events__grid {
    grid-template-columns: 1fr;
    gap: 38px;
  }

  .home-event__content h3 {
    font-size: 21px;
  }
}
</style>
