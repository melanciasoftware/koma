<script setup lang="ts">

import BaseTitle from "../base/BaseTitle.vue";
import PunkTextGlitch from "./PunkTextGlitch.vue";

withDefaults(
    defineProps<{
        size?: "xlg" | "lg" | "md" | "sm" | "xsm";
        as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
        variant?: "primary" | "secondary" | "tertiary";
    }>(),
    {
        size: "md",
        variant: "primary",
    },
);

</script>

<template>
    <BaseTitle class="punk-title" :size="size" :as="as" :variant="variant">
        <PunkTextGlitch><slot /></PunkTextGlitch>
    </BaseTitle>
</template>
