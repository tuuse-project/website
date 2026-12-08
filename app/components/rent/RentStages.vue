<script setup>
import Beam from './svg/beam.vue';
import Bar from './svg/bar.vue';
import Dj from './svg/dj.vue';
import Fog from './svg/fog.vue';
import Speaker from './svg/speaker.vue';
import Strobe from './svg/strobe.vue';
import Par from './svg/par.vue';
import Input from '../Input.vue';

// lines: [количество | null, подпись]
const stages = [
    {
        id: 1,
        level: 'LOW',
        power: 1,
        items: [
            { icon: Speaker, lines: [[2, 'Speakers']] },
            { icon: Par, lines: [[4, 'LED PAR']] },
            { icon: Beam, lines: [[2, 'BEAM']] },
            { icon: Fog, lines: [[1, 'Fog machine']] },
            { icon: Dj, lines: [[null, 'DJ controller - Pioneer']] },
        ],
    },
    {
        id: 2,
        level: 'MID',
        power: 2,
        items: [
            { icon: Speaker, lines: [[2, 'Speakers'], [2, 'Subwoofers']] },
            { icon: Par, lines: [[8, 'LED PAR']] },
            { icon: Bar, lines: [[2, 'LED BAR']] },
            { icon: Strobe, lines: [[4, 'STROBE']] },
            { icon: Beam, lines: [[2, 'BEAM']] },
            { icon: Fog, lines: [[1, 'Fog machine']] },
            { icon: Dj, lines: [[null, 'DJ controller - Pioneer']] },
        ],
    },
    {
        id: 3,
        level: 'HIGH',
        power: 3,
        featured: true,
        items: [
            { icon: Speaker, lines: [[6, 'Speakers'], [4, 'Subwoofers']] },
            { icon: Par, lines: [[12, 'LED PAR']] },
            { icon: Bar, lines: [[4, 'LED BAR (static)']] },
            { icon: Strobe, lines: [[4, 'STROBE']] },
            { icon: Beam, lines: [[4, 'WASH']] },
            { icon: Fog, lines: [[2, 'Fog machines']] },
            { icon: Dj, lines: [[null, 'DJ setup - Pioneer']] },
        ],
    },
];
</script>

<template>
    <section class="stages">
        <div class="stages-header">
            <h2 class="stages-header__title">STAGES<span>.</span></h2>
        </div>

        <hr class="stages__line" />

        <div class="stages-list">
            <article v-for="stage in stages" :key="stage.id" class="stage-item">
                <header class="stage-item__head">
                    <div class="stage-item__meta">
                        <span class="stage-item__num">STAGE {{ stage.id }}</span>
                        <span class="stage-item__power" aria-hidden="true">
                            <i v-for="n in 3" :key="n" :class="{ on: n <= stage.power }"></i>
                        </span>
                    </div>
                    <h3 class="stage-item__title">{{ stage.level }}</h3>
                </header>

                <ul class="eq-list">
                    <li v-for="(item, i) in stage.items" :key="i" class="eq-item">
                        <span class="eq-item__icon">
                            <component :is="item.icon" />
                        </span>
                        <span class="eq-item__content">
                            <span v-for="(line, j) in item.lines" :key="j" class="eq-item__line">
                                <b v-if="line[0]">{{ line[0] }}×</b>
                                {{ line[1] }}
                            </span>
                        </span>
                    </li>
                </ul>
            </article>
        </div>
    </section>
</template>

<style scoped>
.stages {
    --accent: var(--blue, #2f7bff);
    --line: rgba(255, 255, 255, 0.1);
    padding: clamp(80px, 12vw, 150px) 10%;
}

/* ---------- header ---------- */
.stages-header__title {
    font-size: clamp(42px, 6vw, 85px);
    line-height: 0.95;
    letter-spacing: -0.06em;
    text-transform: uppercase;
    margin: 0 0 35px;
}

.stages-header__title span {
    color: var(--accent);
}

.stages__line {
    border: 0;
    border-top: 1px solid var(--line);
    margin: 0;
}

/* ---------- grid ---------- */
.stages-list {
    margin-top: 48px;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(290px, 1fr));
    gap: 20px;
    align-items: stretch;
}

/* ---------- card ---------- */
.stage-item {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: 32px;
    padding: 32px;
    border: 1px solid var(--line);

    /* background: linear-gradient(180deg, rgba(255, 255, 255, 0.04), rgba(255, 255, 255, 0)); */
    overflow: hidden;
    transition: border-color 0.3s ease, transform 0.3s ease;
}

.stage-item::before {
    content: '';
    position: absolute;
    inset: -40% -20% auto -20%;
    height: 80%;
    background: radial-gradient(ellipse at top, var(--accent), transparent 70%);
    opacity: 0;
    transition: opacity 0.4s ease;
    pointer-events: none;
}

.stage-item:hover {
    border-color: var(--accent);
}

.stage-item:hover::before {
    opacity: 0.14;
}

.stage-item--featured {
    border-color: color-mix(in srgb, var(--accent) 55%, transparent);
}

.stage-item--featured::before {
    opacity: 0.1;
}

/* ---------- card head ---------- */
.stage-item__head {
    position: relative;
}

.stage-item__meta {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 14px;
}

.stage-item__num {
    font-size: 13px;
    letter-spacing: 0.18em;
    color: #8a8a8a;
}

.stage-item__power {
    display: flex;
    gap: 4px;
    align-items: flex-end;
}

.stage-item__power i {
    width: 5px;
    border-radius: 2px;
    background: rgba(255, 255, 255, 0.15);
}

.stage-item__power i:nth-child(1) { height: 8px; }
.stage-item__power i:nth-child(2) { height: 13px; }
.stage-item__power i:nth-child(3) { height: 18px; }

.stage-item__power i.on {
    background: var(--accent);
}

.stage-item__title {
    margin: 0;
    font-size: clamp(40px, 5vw, 56px);
    line-height: 0.95;
    letter-spacing: -0.06em;
    text-transform: uppercase;
    color: var(--accent);
}

/* ---------- equipment ---------- */
.eq-list {
    position: relative;
    list-style: none;
    margin: 0;
    padding: 24px 0 0;
    border-top: 1px solid var(--line);
    display: flex;
    flex-direction: column;
    gap: 14px;
}

.eq-item {
    display: flex;
    align-items: center;
    gap: 14px;
}

.eq-item__icon {
    flex: none;
    width: 48px;
    height: 48px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 14px;
    border: 1px solid var(--line);
    background: rgba(255, 255, 255, 0.04);
    color: rgba(255, 255, 255, 0.9);
    transition: color 0.3s ease, border-color 0.3s ease;
}

.eq-item__icon :deep(svg) {
    width: 28px;
    height: 28px;
    display: block;
}

.stage-item:hover .eq-item__icon {
    color: var(--accent);
    border-color: color-mix(in srgb, var(--accent) 40%, transparent);
}

.stage-item:hover .eq-item:nth-child(1) .eq-item__icon {
    transition-delay: 0s;
}
.stage-item:hover .eq-item:nth-child(2) .eq-item__icon {
    transition-delay: 0.1s;
}
.stage-item:hover .eq-item:nth-child(3) .eq-item__icon {
    transition-delay: 0.2s;
}
.stage-item:hover .eq-item:nth-child(4) .eq-item__icon {
    transition-delay: 0.3s;
}
.stage-item:hover .eq-item:nth-child(5) .eq-item__icon {
    transition-delay: 0.4s;
}
.stage-item:hover .eq-item:nth-child(6) .eq-item__icon {
    transition-delay: 0.5s;
}
.stage-item:hover .eq-item:nth-child(7) .eq-item__icon {
    transition-delay: 0.6s;
}
.eq-item__content {
    display: flex;
    flex-direction: column;
    gap: 2px;
    font-size: 15px;
    line-height: 1.3;
    letter-spacing: 0.04em;
    text-transform: uppercase;
}

.eq-item__content b {
    font-weight: 700;
    color: #fff;
    margin-right: 2px;
}

@media (max-width: 600px) {
    .stage-item {
        padding: 24px;
        border-radius: 20px;
    }
}
</style>