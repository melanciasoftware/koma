<script setup lang="ts">

withDefaults(
    defineProps<{
        as?: "label" | "span";
        variant?: "primary" | "secondary" | "tertiary";
    }>(),
    {
        as: "label",
        variant: "tertiary",
    },
);

</script>

<template>
    <component
        :is="as"
        class="base-label"
        :class="`base-label--${variant}`">
        <slot />
    </component>
</template>

<style scoped lang="css">

.base-label {
    color: var(--color-tertiary);
    font-family: var(--font-family);
    font-size: var(--font-size-sm);
    font-weight: 600;
    line-height: var(--line-height-sm);
    letter-spacing: var(--letter-spacing-label);
    overflow-wrap: anywhere;
}

.base-label--primary {
    color: var(--color-primary);
}

.base-label--secondary {
    color: var(--color-secondary);
}

</style>
