<script setup lang="ts">

import { computed } from "vue";

type TitleSize = "xlg" | "lg" | "md" | "sm" | "xsm";
type HeadingTag = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";

const props = withDefaults(
    defineProps<{
        size?: TitleSize;
        as?: HeadingTag;
        variant?: "primary" | "secondary" | "tertiary";
    }>(),
    {
        size: "md",
        variant: "primary",
    },
);

const headingBySize: Record<TitleSize, HeadingTag> = {
    xlg: "h1",
    lg: "h2",
    md: "h3",
    sm: "h4",
    xsm: "h5",
};

const tag = computed(() => props.as ?? headingBySize[props.size]);

</script>

<template>
    <component
        :is="tag"
        class="base-title"
        :class="[`base-title--${size}`, `base-title--${variant}`]">
        <slot />
    </component>
</template>

<style scoped lang="css">

.base-title {
    margin: 0;
    color: var(--color-primary);
    font-family: var(--font-family);
    font-weight: 700;
    line-height: var(--line-height-sm);
    letter-spacing: var(--letter-spacing-heading);
    overflow-wrap: anywhere;
    text-wrap: balance;
}

.base-title--xlg { font-size: var(--font-size-title-xlg); }
.base-title--lg { font-size: var(--font-size-title-lg); }
.base-title--md { font-size: var(--font-size-title-md); }
.base-title--sm { font-size: var(--font-size-title-sm); }
.base-title--xsm { font-size: var(--font-size-title-xsm); }

.base-title--secondary { color: var(--color-secondary); }
.base-title--tertiary { color: var(--color-tertiary); }

</style>
