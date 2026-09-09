<script setup lang="ts">

import BaseLabel from "../base/BaseLabel.vue";
import PunkTextGlitch from "./PunkTextGlitch.vue";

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
    <BaseLabel class="punk-label" :as="as" :variant="variant">
        <PunkTextGlitch><slot /></PunkTextGlitch>
    </BaseLabel>
</template>
