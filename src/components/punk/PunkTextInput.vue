<script setup lang="ts">

import BaseTextInput from "../base/BaseTextInput.vue";
import PunkGlitchOverlay from "./PunkGlitchOverlay.vue";
import { usePunkGlitch } from "../../composables/usePunkGlitch";

defineOptions({ inheritAttrs: false });

type TextInputType = "text" | "email" | "password" | "search" | "tel" | "url";

const props = withDefaults(
    defineProps<{
        id: string;
        label: string;
        hint?: string;
        error?: string;
        type?: TextInputType;
    }>(),
    {
        type: "text",
    },
);

const model = defineModel<string>({ required: true });
const { bands, isGlitching, onPulseEnd, pulseKey } = usePunkGlitch();

</script>

<template>

    <div class="punk-text-input">

        <BaseTextInput
            v-model="model"
            v-bind="$attrs"
            :id="props.id"
            :label="props.label"
            :hint="props.hint"
            :error="props.error"
            :type="props.type"
            floating-label
            :class="{ 'punk-text-input__control--glitching': isGlitching }">

            <template #adornment>
                <PunkGlitchOverlay
                    v-if="isGlitching"
                    :key="pulseKey"
                    :bands="bands"
                    @pulse-end="onPulseEnd" />
            </template>

        </BaseTextInput>

    </div>

</template>

<style scoped lang="css">

.punk-text-input {
    --punk-glitch-duration: 220ms;
    --punk-glitch-overflow: 0.5rem;
    --punk-glitch-band-size: 0.1875rem;
    --punk-glitch-main: color-mix(in srgb, var(--color-text-primary) 92%, transparent);
    --punk-glitch-signal: color-mix(in srgb, var(--color-secondary) 88%, transparent);

    min-inline-size: 0;
}

.punk-text-input :deep(.punk-text-input__control--glitching) {
    animation:
        punk-text-input-glitch-roll var(--punk-glitch-duration) steps(5, end) both,
        punk-text-input-glitch-fringe var(--punk-glitch-duration) steps(4, end) both;
}

@keyframes punk-text-input-glitch-roll {

    0%,
    100% {
        transform: translate3d(0, 0, 0);
    }

    15% {
        transform: translate3d(-0.09375rem, 0.125rem, 0);
    }

    35% {
        transform: translate3d(0.0625rem, -0.0625rem, 0);
    }

    55% {
        transform: translate3d(-0.125rem, 0.09375rem, 0);
    }

    80% {
        transform: translate3d(0.0625rem, 0, 0);
    }

}

@keyframes punk-text-input-glitch-fringe {

    0%,
    100% {
        text-shadow: none;
    }

    25% {
        text-shadow:
            -0.0625rem 0 var(--punk-glitch-signal),
            0.0625rem 0 var(--punk-glitch-main);
    }

    60% {
        text-shadow:
            0.0625rem 0 var(--punk-glitch-signal),
            -0.0625rem 0 var(--punk-glitch-main);
    }

}

@media (prefers-reduced-motion: reduce) {

    .punk-text-input :deep(.punk-text-input__control--glitching) {
        animation: none;
    }

}

</style>
