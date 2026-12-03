<script setup lang="ts">

import type { GlitchBand } from "../../composables/usePunkGlitch";

defineProps<{
    bands: GlitchBand[];
}>();

const emit = defineEmits<{
    (event: "pulse-end"): void;
}>();

const noiseFilterId = `punk-glitch-noise-${Math.random().toString(36).slice(2, 9)}`;
const noiseSeed = Math.floor(Math.random() * 100);

const handlePulseEnd = () => {

    emit("pulse-end");

};

</script>

<template>

    <span
        class="punk-glitch-overlay"
        aria-hidden="true"
        @animationend.self="handlePulseEnd">

        <svg class="punk-glitch-overlay__defs" aria-hidden="true" focusable="false">
            <filter :id="noiseFilterId" color-interpolation-filters="sRGB">
                <feTurbulence
                    type="fractalNoise"
                    baseFrequency="0.9"
                    numOctaves="2"
                    :seed="noiseSeed"
                    stitchTiles="stitch"
                    result="noise" />
                <feColorMatrix
                    in="noise"
                    type="matrix"
                    values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.6 0" />
            </filter>
        </svg>

        <span
            v-for="band in bands"
            :key="band.id"
            class="punk-glitch-overlay__band"
            :class="{ 'punk-glitch-overlay__band--signal': band.signal }"
            :style="{
                '--punk-glitch-band-offset': `${band.offset}%`,
                '--punk-glitch-band-shift': `${band.shift}px`,
                '--punk-glitch-band-opacity': `${band.opacity}`,
            }">
        </span>

        <span
            class="punk-glitch-overlay__noise"
            :style="{ filter: `url(#${noiseFilterId})` }">
        </span>

    </span>

</template>

<style scoped lang="css">

.punk-glitch-overlay {
    position: absolute;
    z-index: 2;
    inset: calc(-1 * var(--punk-glitch-overflow));
    pointer-events: none;
    user-select: none;
    animation: punk-glitch-overlay-pulse var(--punk-glitch-duration) steps(4, end) both;
}

.punk-glitch-overlay__defs {
    position: absolute;
    inline-size: 0;
    block-size: 0;
    overflow: hidden;
}

.punk-glitch-overlay__band {
    position: absolute;
    inset-inline: 0;
    inset-block-start: var(--punk-glitch-band-offset);
    block-size: var(--punk-glitch-band-size);
    background-color: var(--punk-glitch-main);
    opacity: var(--punk-glitch-band-opacity);
    animation: punk-glitch-band var(--punk-glitch-duration) steps(4, end) both;
}

.punk-glitch-overlay__band--signal {
    background-color: var(--punk-glitch-signal);
}

.punk-glitch-overlay__noise {
    position: absolute;
    inset: 0;
    mix-blend-mode: overlay;
    animation: punk-glitch-noise var(--punk-glitch-duration) steps(3, end) both;
}

@keyframes punk-glitch-overlay-pulse {

    0%,
    100% {
        opacity: 0;
    }

    15% {
        opacity: 1;
    }

    80% {
        opacity: 1;
    }

}

@keyframes punk-glitch-band {

    0%,
    100% {
        transform: translateX(0);
    }

    30% {
        transform: translateX(var(--punk-glitch-band-shift));
    }

    55% {
        transform: translateX(calc(var(--punk-glitch-band-shift) * -0.6));
    }

}

@keyframes punk-glitch-noise {

    0%,
    100% {
        opacity: 0;
    }

    25% {
        opacity: 0.5;
    }

    50% {
        opacity: 0.2;
    }

    75% {
        opacity: 0.45;
    }

}

@media (prefers-reduced-motion: reduce) {

    .punk-glitch-overlay {
        display: none;
        animation: none;
    }

}

</style>
