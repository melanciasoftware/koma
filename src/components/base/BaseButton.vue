<script setup lang="ts">

import { useAttrs } from "vue";

defineOptions({ inheritAttrs: false });

type ButtonType = "button" | "submit" | "reset";
type ButtonVariant = "primary" | "secondary" | "tertiary" | "danger" | "success";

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

</script>

<template>

    <button
        v-bind="attrs"
        class="base-button"
        :class="[
            `base-button--${props.variant}`,
            {
                'base-button--loading': props.loading,
            },
        ]"
        :type="props.type"
        :disabled="props.disabled || props.loading"
        :aria-busy="props.loading">

        <span
            v-if="props.loading"
            class="base-button__spinner"
            aria-hidden="true">
        </span>

        <span class="base-button__label">

            <template v-if="props.loading">
                {{ props.loadingLabel }}
            </template>

            <slot v-else />

        </span>

        <slot name="adornment" />

    </button>

</template>

<style scoped lang="css">

.base-button {
    --button-edge: color-mix(
        in srgb,
        var(--button-background) 72%,
        var(--button-foreground)
    );
    --button-edge-hover: color-mix(
        in srgb,
        var(--button-background-hover) 72%,
        var(--button-foreground)
    );

    position: relative;
    z-index: 1;
    isolation: isolate;
    overflow: hidden;
    /* Use the component's CSS for button appearance. */
    -webkit-appearance: none;
    appearance: none;
    display: inline-flex;
    gap: var(--space-md);
    align-items: center;
    justify-content: center;
    min-block-size: var(--control-height);
    padding: var(--space-md) var(--space-lg);
    border: var(--border-width-md) solid var(--button-edge);
    border-radius: 0;
    background-color: var(--button-background);
    color: var(--button-foreground);
    cursor: pointer;
    font-weight: 600;
    transition:
        background-color var(--duration-md) var(--ease-standard),
        border-color var(--duration-md) var(--ease-standard);
}

.base-button__label {
    position: relative;
    z-index: 1;
    line-height: 1;
    translate: 0 0.0625em;
}

.base-button__spinner {
    position: relative;
    z-index: 1;
    flex: none;
    inline-size: 1rem;
    block-size: 1rem;
    border: var(--border-width-md) solid currentColor;
    border-inline-end-color: transparent;
    border-radius: 50%;
    pointer-events: none;
    animation: base-button-spin var(--duration-lg) linear infinite;
}

.base-button--primary {
    --button-background: var(--color-primary);
    --button-background-hover: var(--color-primary-hover);
    --button-foreground: var(--color-on-primary);
}

.base-button--secondary {
    --button-background: var(--color-secondary);
    --button-background-hover: var(--color-secondary-hover);
    --button-foreground: var(--color-on-secondary);
}

.base-button--tertiary {
    --button-background: var(--color-tertiary);
    --button-background-hover: var(--color-tertiary-hover);
    --button-foreground: var(--color-on-tertiary);
}

.base-button--danger {
    --button-background: var(--color-danger);
    --button-background-hover: var(--color-danger-hover);
    --button-foreground: var(--color-on-danger);
}

.base-button--success {
    --button-background: var(--color-success);
    --button-background-hover: var(--color-success-hover);
    --button-foreground: var(--color-on-success);
}

.base-button:not(:disabled):hover {
    background-color: var(--button-background-hover);
    border-color: var(--button-edge-hover);
}

.base-button:not(:disabled):active {
    border-color: var(--button-foreground);
    translate: 0 1px;
}

.base-button:disabled {
    cursor: not-allowed;
}

.base-button:disabled:not(.base-button--loading) {
    border-color: var(--color-border);
    background-color: var(--color-bg-surface);
    color: var(--color-text-muted);
    opacity: var(--opacity-disabled);
}

.base-button:disabled.base-button--loading {
    cursor: progress;
}

.base-button:focus-visible {
    border-color: var(--color-focus-ring);
}

@keyframes base-button-spin {

    to {
        transform: rotate(360deg);
    }

}

@media (prefers-reduced-motion: reduce) {

    .base-button__spinner {
        animation: none;
    }

}

</style>
