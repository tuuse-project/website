<script setup lang="ts">
import { ArrowUpRight } from 'lucide-vue-next'
import type { HomeHero } from '~/types/home'

defineProps<{
    data: HomeHero
}>()
</script>

<template>
    <section class="hero">
        <div class="hero__media">
            <img v-if="data.image" :src="data.image" alt="" class="hero__image" fetchpriority="high" />
        </div>

        <div class="hero__overlay"></div>
        <div class="hero__grain"></div>

        <div class="hero__top">
            <span class="hero__index">EST. 2026</span>
        </div>

        <div class="hero__content">
           
            <h1 class="hero__title">

                {{ data.title }}
            </h1>

            <div class="hero__bottom">
                <div class="hero__description">
                    <p>{{ data.description }}</p>

                    <NuxtLink v-if="data.buttonText && data.buttonUrl" :to="data.buttonUrl" class="hero__button">
                        <div class="hero-button--tl"></div>
            <div class="hero-button--tr"></div>
            <div class="hero-button--bl"></div>
            <div class="hero-button--br"></div>
                        <span>{{ data.buttonText }}</span>
                        <ArrowUpRight :size="19" />
                    </NuxtLink>
                </div>

                <div class="hero__categories">
                    <span>PEOPLE</span>
                    <span>MUSIC</span>
                    <span>ATMOSPHERE</span>
                </div>
            </div>
        </div>

        <div class="hero__coordinates">
            <span>47°01'22'' N</span>
            <span>28°50'07'' E</span>
        </div>
    </section>
</template>

<style scoped>
.hero {
    position: relative;
    min-height: 760px;
    height: calc(100svh - 90px);
    max-height: 1100px;

    display: flex;
    flex-direction: column;
    justify-content: space-between;

    padding: 35px 6% 45px;
    overflow: hidden;

    background: #090909;
    color: #fff;
    isolation: isolate;
}

/* BACKGROUND */

.hero__media {
    position: absolute;
    inset: 0;
    z-index: -3;
    overflow: hidden;
}

.hero__image {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center;

    transform: scale(1.08);
    animation: heroReveal 2s cubic-bezier(.2, .7, .2, 1) forwards;
}

@keyframes heroReveal {
    to {
        transform: scale(1);
    }
}

/* OVERLAY */

.hero__overlay {
    position: absolute;
    inset: 0;
    z-index: -2;

    background:
        linear-gradient(90deg,
            rgba(0, 0, 0, .65) 0%,
            rgba(0, 0, 0, .25) 55%,
            rgba(0, 0, 0, .15) 100%),
        linear-gradient(0deg,
            rgba(0, 0, 0, .8) 0%,
            transparent 50%,
            rgba(0, 0, 0, .25) 100%);
}

/* GRAIN */

.hero__grain {
    position: absolute;
    inset: 0;
    z-index: -1;
    pointer-events: none;
    opacity: .13;

    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.35'/%3E%3C/svg%3E");
}

/* TOP */

.hero__top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 20px;

    font-size: 9px;
    font-weight: 700;
    letter-spacing: 2px;
    text-transform: uppercase;
}

.hero__brand {
    font-size: 23px;
    font-weight: 900;
    letter-spacing: -2px;
}

.hero__edition,
.hero__index {
    color: rgba(255, 255, 255, .65);
}

/* CONTENT */

.hero__content {
    width: 100%;
    margin-top: auto;
    margin-bottom: 65px;
}

/* EYEBROW */

.hero__eyebrow {
    display: flex;
    align-items: center;
    gap: 12px;

    margin-bottom: 25px;

    font-size: 10px;
    font-weight: 600;
    letter-spacing: 3px;
    text-transform: uppercase;

    color: rgba(255, 255, 255, .8);

    animation: heroFadeUp .9s .2s both;
}


/* TITLE */

.hero__title {
    max-width: 1400px;

    font-size: clamp(65px, 12.5vw, 190px);
    line-height: .78;

    font-weight: 900;
    letter-spacing: -.095em;
    text-transform: uppercase;

    margin: 0 0 55px;

    overflow-wrap: anywhere;
    text-wrap: balance;

    animation: heroFadeUp 1s .35s both;
}

.hero__title-dot {
    color: #6c6c6c;
}

/* BOTTOM */

.hero__bottom {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    gap: 40px;

    /* border-top: 1px solid rgba(255,255,255,.3); */


    animation: heroFadeUp 1s .55s both;
}

/* DESCRIPTION */

.hero__description {
    max-width: 420px;
}

.hero__description p {
    max-width: 380px;

    color: rgba(255, 255, 255, .75);

    font-size: 15px;
    line-height: 1.7;

    margin: 0 0 25px;
}

/* BUTTON */

.hero__button {
    display: inline-flex;
    align-items: center;
    justify-content: space-between;
    gap: .5rem;

    position: relative;
    padding: 17px 21px;

    background: #57575700;
    color: #ffffff;

    font-size: 10px;
    font-weight: 800;
    letter-spacing: 1px;
    text-transform: uppercase;
    text-decoration: none;

    transition: .3s ease;
}

.hero-button--bl,
.hero-button--br,
.hero-button--tl,
.hero-button--tr {
    position: absolute;
    content: ' ';
    width: 1rem;
    height: 1rem;
    border: solid 2px white;
    transition: all 0.3s ease-in-out;
}

.hero-button--tl {
    top: 0;
    left: 0;
    border-bottom: none;
    border-right: none;
}

.hero-button--tr {
    top: 0;
    right: 0;
    border-bottom: none;
    border-left: none;
}

.hero-button--bl {
    bottom: 0;
    left: 0;
    border-top: none;
    border-right: none;
}

.hero-button--br {
    bottom: 0;
    right: 0;
    border-top: none;
    border-left: none;
}

.hero__button:hover {
    background: white;
    color: black;
    /* gap: 70px;xs */
}

.hero__button:hover .hero-button--br {
    transform: translate(4px, 4px)
}

.hero__button:hover .hero-button--tr {
    transform: translate(4px, -4px);
}

.hero__button:hover .hero-button--tl {
    transform: translate(-4px, -4px);
}

.hero__button:hover .hero-button--bl {
    transform: translate(-4px, 4px);
}

/* CATEGORIES */

.hero__categories {
    display: flex;
    gap: 35px;

    font-size: 9px;
    font-weight: 700;
    letter-spacing: 1.5px;
}

.hero__categories span {
    color: rgba(255, 255, 255, .7);
    transition: color .3s;
}


/* SCROLL */

.hero__scroll {
    position: absolute;
    bottom: 45px;
    left: 50%;

    display: flex;
    align-items: center;
    gap: 15px;

    transform: translateX(-50%);

    font-size: 8px;
    letter-spacing: 2px;
    white-space: nowrap;
    color: rgba(255, 255, 255, .6);
}

.hero__scroll-line {
    width: 45px;
    height: 1px;
    background: rgba(255, 255, 255, .6);
    transform-origin: left;
    animation: scrollLine 2s infinite;
}

@keyframes scrollLine {

    0%,
    100% {
        transform: scaleX(.4);
    }

    50% {
        transform: scaleX(1);
    }
}

/* COORDINATES */

.hero__coordinates {
    position: absolute;
    right: 6%;
    top: 50%;

    display: flex;
    flex-direction: column;
    gap: 7px;

    font-size: 8px;
    letter-spacing: 2px;
    color: rgba(255, 255, 255, .6);
}

/* ANIMATION */

@keyframes heroFadeUp {
    from {
        opacity: 0;
        transform: translateY(35px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}

/* RESPONSIVE */

@media (max-width: 900px) {
    .hero {
        padding: 30px 6%;
    }

    .hero__categories {
        flex-direction: column;
        gap: 12px;
    }

    .hero__coordinates {
        display: none;
    }

    .hero__title {
        font-size: clamp(65px, 14vw, 120px);
    }
}

@media (max-width: 600px) {
    .hero {
        min-height: 700px;
        height: calc(100svh - 70px);
        padding: 25px 12px;
    }

    .hero__edition {
        display: none;
    }

    .hero__title {
        font-size: clamp(58px, 16vw, 95px);
        margin-bottom: 35px;
    }

    .hero__content {
        margin-bottom: 75px;
    }

    .hero__bottom {
        flex-direction: column;
        align-items: flex-start;
        gap: 30px;
    }

    .hero__description p {
        font-size: 13px;
    }

    .hero__categories {
        flex-direction: row;
        flex-wrap: wrap;
        gap: 15px;
        font-size: 8px;
    }

    .hero__scroll {
        left: 6%;
        transform: none;
        bottom: 25px;
    }

    .hero__button {
        width: 100%;
    }
}

@media (prefers-reduced-motion: reduce) {

    .hero__image,
    .hero__eyebrow,
    .hero__title,
    .hero__bottom,
    .hero__scroll-line {
        animation: none;
        transform: none;
    }
}

@media (max-width: 900px) {

  .hero {
    padding: 10px 20px !important;
    text-align: center;
  }

  .hero__bottom {
    flex-direction: column;
    width: 100%;
    text-align: center;
    justify-content: center;
    align-items: center;
  }

  .about__container {
    gap: 45px;
  }

  .hero__categories {
    flex-direction: row;
  }

}
</style>
