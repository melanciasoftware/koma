<script setup lang="ts">

import PunkGlitchOverlay from "./PunkGlitchOverlay.vue";
import { usePunkGlitch } from "../../composables/usePunkGlitch";

const { bands, isGlitching, onPulseEnd, pulseKey } = usePunkGlitch();

</script>

<template>
    <span
        class="punk-text-glitch"
        :class="{ 'punk-text-glitch--active': isGlitching }">
        <slot />
        <PunkGlitchOverlay
            v-if="isGlitching"
            :key="pulseKey"
            :bands="bands"
            @pulse-end="onPulseEnd" />
    </span>
</template>

<style scoped lang="css">

.punk-text-glitch {
    --punk-glitch-duration: 220ms;
    --punk-glitch-overflow: 0.125rem;
    --punk-glitch-band-size: 0.0625rem;
    --punk-glitch-main: color-mix(in srgb, currentColor 75%, transparent);
    --punk-glitch-signal: color-mix(in srgb, var(--color-secondary) 88%, transparent);

    position: relative;
    isolation: isolate;
    display: inline-block;
    max-inline-size: 100%;
    vertical-align: bottom;
}

.punk-text-glitch--active {
    animation: punk-text-glitch-pulse var(--punk-glitch-duration) steps(4, end) both;
}

@keyframes punk-text-glitch-pulse {
    0%,
    100% {
        transform: translate3d(0, 0, 0);
        text-shadow: none;
    }

    25% {
        transform: translate3d(-0.0625rem, 0.0625rem, 0);
        text-shadow:
            -0.0625rem 0 var(--punk-glitch-signal),
            0.0625rem 0 var(--punk-glitch-main);
    }

    60% {
        transform: translate3d(0.0625rem, -0.0625rem, 0);
        text-shadow:
            0.0625rem 0 var(--punk-glitch-signal),
            -0.0625rem 0 var(--punk-glitch-main);
    }
}

@media (prefers-reduced-motion: reduce) {
    .punk-text-glitch--active {
        animation: none;
    }
}

</style>
