<script setup lang="ts">

import { computed } from "vue";
import BaseLabel from "./BaseLabel.vue";

defineOptions({
    inheritAttrs: false,
});

type TextInputType =
    | "text"
    | "email"
    | "password"
    | "search"
    | "tel"
    | "url";

const props = withDefaults(
    defineProps<{
        id: string;
        label: string;
        hint?: string;
        error?: string;
        type?: TextInputType;
        floatingLabel?: boolean;
        placeholder?: string;
    }>(),
    {
        type: "text",
    },
);

const model = defineModel<string>({
    required: true,
});

const describedBy = computed(() => {

    const ids: string[] = [];

    if (props.hint) {
        ids.push(`${props.id}-hint`);
    }

    if (props.error) {
        ids.push(`${props.id}-error`);
    }

    return !!ids.length
        ? ids.join(" ")
        : undefined;

});

</script>

<template>

    <div
        class="base-text-input"
        :class="{ 'base-text-input--floating': floatingLabel }">
        
        <BaseLabel
            v-if="!floatingLabel"
            class="base-text-input__label"
            :for="id">
            {{ label }}
        </BaseLabel>

        <div class="base-text-input__control-wrapper">

            <input
                v-model="model"
                v-bind="$attrs"
                class="base-text-input__control"
                :id="id"
                :type="type"
                :placeholder="floatingLabel ? (placeholder || ' ') : placeholder"
                :aria-describedby="describedBy"
                :aria-invalid="error ? true : undefined">

            <BaseLabel
                v-if="floatingLabel"
                class="base-text-input__label base-text-input__floating-label"
                :for="id">
                {{ label }}
            </BaseLabel>

            <slot name="adornment" />

        </div>

        <p
            v-if="hint"
            class="base-text-input__hint"
            :id="`${id}-hint`">
            {{ hint }}
        </p>

        <p
            v-if="error"
            class="base-text-input__error"
            :id="`${id}-error`">
            {{ error }}
        </p>

    </div>

</template>

<style scoped lang="css">

.base-text-input {
    display: grid;
    gap: var(--space-sm);
}

.base-text-input__label {
    font-weight: 600;
    line-height: var(--line-height-sm);
}

.base-text-input__control-wrapper {
    position: relative;
    isolation: isolate;
    min-inline-size: 0;
}

.base-text-input__control {
    display: block;
    min-inline-size: 0;
    inline-size: 100%;
    min-block-size: 2.75rem;
    padding: var(--space-md) var(--space-lg);
    border: var(--border-width-md) solid var(--color-border);
    border-radius: var(--radius-md);
    background-color: var(--color-bg-elevated);
    color: var(--color-text-primary);
    transition:
        background-color var(--duration-md) var(--ease-standard),
        border-color var(--duration-md) var(--ease-standard);
}

.base-text-input__control::placeholder {
    color: var(--color-text-muted);
    opacity: 1;
}

.base-text-input__control:not(:disabled):hover {
    border-color: var(--color-text-muted);
}

.base-text-input__control:focus-visible {
    border-color: var(--color-primary);
}

.base-text-input__control:disabled {
    background-color: var(--color-bg-surface);
    color: var(--color-text-muted);
    cursor: not-allowed;
}

.base-text-input__control[aria-invalid="true"] {
    border-color: var(--color-danger);
}

.base-text-input--floating {
    padding-block-start: calc(1.2em + var(--space-sm));
}

.base-text-input__floating-label {
    position: absolute;
    z-index: 1;
    inset-block-start: 50%;
    inset-inline-start: calc(var(--space-lg) + var(--border-width-md));
    max-inline-size: calc(100% - 2 * (var(--space-lg) + var(--border-width-md)));
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    color: var(--color-text-muted);
    transform: translateY(-50%);
    transform-origin: left bottom;
    cursor: text;
    transition:
        inset-block-start var(--duration-md) var(--ease-standard),
        inset-inline-start var(--duration-md) var(--ease-standard),
        transform var(--duration-md) var(--ease-standard),
        color var(--duration-md) var(--ease-standard);
}

.base-text-input__control:focus ~ .base-text-input__floating-label,
.base-text-input__control:not(:placeholder-shown) ~ .base-text-input__floating-label {
    inset-block-start: 0;
    inset-inline-start: 0;
    transform: translateY(calc(-100% - var(--space-sm))) scale(0.8);
    color: var(--color-tertiary);
}

.base-text-input__control:focus ~ .base-text-input__floating-label {
    color: var(--color-tertiary);
}

.base-text-input__control[aria-invalid="true"] ~ .base-text-input__floating-label {
    color: var(--color-danger);
}

.base-text-input__control:disabled ~ .base-text-input__floating-label {
    color: var(--color-text-muted);
    cursor: not-allowed;
}

.base-text-input--floating .base-text-input__control:not(:focus)::placeholder {
    opacity: 0;
}

@media (prefers-reduced-motion: reduce) {
    .base-text-input__floating-label {
        transition: none;
    }
}

.base-text-input__hint,
.base-text-input__error {
    font-size: var(--font-size-sm);
    line-height: var(--line-height-md);
}

</style>
