<script setup lang="ts">

import { useAttrs } from "vue";
import BaseButton from "../base/BaseButton.vue";
import PunkGlitchOverlay from "./PunkGlitchOverlay.vue";
import { usePunkGlitch } from "../../composables/usePunkGlitch";

defineOptions({ inheritAttrs: false });

type ButtonType = "button" | "submit" | "reset";
type ButtonVariant = "primary" | "secondary" | "tertiary" | "danger" | "success";
type ButtonCodeCorner = "top-left" | "top-right" | "bottom-right" | "bottom-left";

// Chinese and Japanese have no bare consonant letters; single Hanzi/Katakana stand in instead.
const CONSONANT_POOL = [
    ...Array.from("BCDFGHJKLMNPQRSTVWXYZ"), // Latin
    ...Array.from("ΒΓΔΖΘΚΛΜΝΞΠΡΣΤΦΧΨ"), // Greek
    ...Array.from("БВГДЖЗКЛМНПРСТФХЦЧШЩ"), // Cyrillic
    ...Array.from("ㄱㄴㄷㄹㅁㅂㅅㅈㅊㅋㅌㅍㅎ"), // Korean
    ...Array.from("龙凤山河风云火水金木土"), // Chinese
    ...Array.from("カキクケコサシスセソタチツテト"), // Japanese
];
const CODE_CORNERS: ButtonCodeCorner[] = [
    "top-left",
    "top-right",
    "bottom-right",
    "bottom-left",
];
const randomConsonant = CONSONANT_POOL[Math.floor(Math.random() * CONSONANT_POOL.length)];
const hudCode = `${randomConsonant}${String(Math.floor(Math.random() * 100)).padStart(2, "0")}`;
const codeCorner = CODE_CORNERS[Math.floor(Math.random() * CODE_CORNERS.length)];

const props = withDefaults(
    defineProps<{
        type?: ButtonType;
        disabled?: boolean;
        loading?: boolean;
        loadingLabel?: string;
        variant?: ButtonVariant;
    }>(),
    {
        type: "button",
        disabled: false,
        loading: false,
        loadingLabel: "Loading...",
        variant: "primary",
    },
);
const attrs = useAttrs();

const { bands, isGlitching, onPulseEnd, pulseKey } = usePunkGlitch();

</script>

<template>

    <span
        class="punk-button"
        :class="`punk-button--${props.variant}`">

        <BaseButton
            v-bind="attrs"
            class="punk-button__control"
            :class="[
                `punk-button__control--code-${codeCorner}`,
                {
                    'punk-button__control--glitching': isGlitching,
                },
            ]"
            :type="props.type"
            :disabled="props.disabled"
            :loading="props.loading"
            :loading-label="props.loadingLabel"
            :variant="props.variant">

            <slot />

            <template #adornment>
                <span
                    class="punk-button__code"
                    aria-hidden="true">
                    {{ hudCode }}
                </span>
            </template>

        </BaseButton>

        <PunkGlitchOverlay
            v-if="isGlitching"
            :key="pulseKey"
            :bands="bands"
            @pulse-end="onPulseEnd" />

    </span>

</template>

<style scoped lang="css">

.punk-button {
    --punk-glitch-duration: 220ms;
    --punk-glitch-overflow: 0.5rem;
    --punk-glitch-band-size: 0.1875rem;
    --button-cut: var(--cut-md);
    --button-code-inline-size: 1.875rem;
    --button-code-block-size: 1.125rem;

    position: relative;
    isolation: isolate;
    display: inline-flex;
}

.punk-button--primary {
    --punk-glitch-main: color-mix(in srgb, var(--color-on-primary) 92%, transparent);
    --punk-glitch-signal: color-mix(in srgb, var(--color-secondary) 88%, transparent);
    --button-code-background: var(--color-secondary);
    --button-code-background-hover: var(--color-secondary-hover);
    --button-code-foreground: var(--color-on-secondary);
}

.punk-button--secondary {
    --punk-glitch-main: color-mix(in srgb, var(--color-on-secondary) 92%, transparent);
    --punk-glitch-signal: color-mix(in srgb, var(--color-primary) 88%, transparent);
    --button-code-background: var(--color-primary);
    --button-code-background-hover: var(--color-primary-hover);
    --button-code-foreground: var(--color-on-primary);
}

.punk-button--tertiary {
    --punk-glitch-main: color-mix(in srgb, var(--color-on-tertiary) 92%, transparent);
    --punk-glitch-signal: color-mix(in srgb, var(--color-secondary) 88%, transparent);
    --button-code-background: var(--color-secondary);
    --button-code-background-hover: var(--color-secondary-hover);
    --button-code-foreground: var(--color-on-secondary);
}

.punk-button--danger {
    --punk-glitch-main: color-mix(in srgb, var(--color-on-danger) 92%, transparent);
    --punk-glitch-signal: color-mix(in srgb, var(--color-success) 88%, transparent);
    --button-code-background: var(--color-success);
    --button-code-background-hover: var(--color-success-hover);
    --button-code-foreground: var(--color-on-success);
}

.punk-button--success {
    --punk-glitch-main: color-mix(in srgb, var(--color-on-success) 92%, transparent);
    --punk-glitch-signal: color-mix(in srgb, var(--color-danger) 88%, transparent);
    --button-code-background: var(--color-danger);
    --button-code-background-hover: var(--color-danger-hover);
    --button-code-foreground: var(--color-on-danger);
}

.punk-button__control--glitching {
    animation: punk-button-glitch-roll var(--punk-glitch-duration) steps(5, end) both;
}

.punk-button__control--glitching :deep(.base-button__label) {
    animation: punk-button-glitch-fringe var(--punk-glitch-duration) steps(4, end) both;
}

.punk-button__code {
    position: absolute;
    z-index: 1;
    display: grid;
    inline-size: var(--button-code-inline-size);
    block-size: var(--button-code-block-size);
    place-items: center;
    background-color: var(--button-code-background);
    color: var(--button-code-foreground);
    font-size: 0.625rem;
    font-weight: 700;
    letter-spacing: 0.04em;
    line-height: 1;
    pointer-events: none;
    user-select: none;
    transition: background-color var(--duration-md) var(--ease-standard);
}

.punk-button__control--code-top-left,
.punk-button__control--code-bottom-left {
    padding-left: calc(
        var(--space-lg)
        + var(--button-code-inline-size)
        + var(--space-sm)
    );
}

.punk-button__control--code-top-right,
.punk-button__control--code-bottom-right {
    padding-right: calc(
        var(--space-lg)
        + var(--button-code-inline-size)
        + var(--space-sm)
    );
}

.punk-button__control--code-top-left {
    clip-path: polygon(
        0 0,
        calc(100% - var(--button-cut)) 0,
        100% var(--button-cut),
        100% calc(100% - var(--button-cut)),
        calc(100% - var(--button-cut)) 100%,
        var(--cut-sm) 100%,
        0 calc(100% - var(--cut-sm))
    );
}

.punk-button__control--code-top-left .punk-button__code {
    top: calc(-1 * var(--border-width-md));
    left: calc(-1 * var(--border-width-md));
}

.punk-button__control--code-top-right {
    clip-path: polygon(
        var(--cut-sm) 0,
        100% 0,
        100% calc(100% - var(--button-cut)),
        calc(100% - var(--button-cut)) 100%,
        var(--button-cut) 100%,
        0 calc(100% - var(--button-cut)),
        0 var(--cut-sm)
    );
}

.punk-button__control--code-top-right .punk-button__code {
    top: calc(-1 * var(--border-width-md));
    right: calc(-1 * var(--border-width-md));
}

.punk-button__control--code-bottom-right {
    clip-path: polygon(
        var(--button-cut) 0,
        calc(100% - var(--cut-sm)) 0,
        100% var(--cut-sm),
        100% 100%,
        var(--button-cut) 100%,
        0 calc(100% - var(--button-cut)),
        0 var(--button-cut)
    );
}

.punk-button__control--code-bottom-right .punk-button__code {
    right: calc(-1 * var(--border-width-md));
    bottom: calc(-1 * var(--border-width-md));
}

.punk-button__control--code-bottom-left {
    clip-path: polygon(
        var(--button-cut) 0,
        calc(100% - var(--button-cut)) 0,
        100% var(--button-cut),
        100% calc(100% - var(--cut-sm)),
        calc(100% - var(--cut-sm)) 100%,
        0 100%,
        0 var(--button-cut)
    );
}

.punk-button__control--code-bottom-left .punk-button__code {
    bottom: calc(-1 * var(--border-width-md));
    left: calc(-1 * var(--border-width-md));
}

.punk-button__control:not(:disabled):hover .punk-button__code {
    background-color: var(--button-code-background-hover);
}

.punk-button__control:disabled:not(.base-button--loading) {
    --button-code-background: var(--color-bg-surface);
    --button-code-foreground: var(--color-text-muted);
}

@keyframes punk-button-glitch-roll {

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

@keyframes punk-button-glitch-fringe {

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

    .punk-button__control--glitching {
        animation: none;
    }

    .punk-button__control--glitching :deep(.base-button__label) {
        animation: none;
    }

}

</style>
