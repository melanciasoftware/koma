<script setup lang="ts">

import { ref } from "vue";
import BaseLabel from "../../components/base/BaseLabel.vue";
import BaseTitle from "../../components/base/BaseTitle.vue";
import PunkTextInput from "../../components/punk/PunkTextInput.vue";
import PunkButton from "../../components/punk/PunkButton.vue";
import PunkLabel from "../../components/punk/PunkLabel.vue";
import PunkTitle from "../../components/punk/PunkTitle.vue";

const demoInput = ref("");

</script>

<template>
<PunkTitle size="xlg" class="dashboard-title">Under construction 🚧</PunkTitle>

<section class="dashboard-typography" aria-label="Punk typography preview">
    <PunkLabel as="span">Punk / signal online</PunkLabel>
    <PunkTitle size="xlg" as="h2" variant="tertiary">Extra large title</PunkTitle>
    <PunkTitle size="lg" as="h2" variant="tertiary">Large title</PunkTitle>
    <PunkTitle size="md" as="h2" variant="tertiary">Medium title</PunkTitle>
    <PunkTitle size="sm" as="h2" variant="tertiary">Small title</PunkTitle>
    <PunkTitle size="xsm" as="h2" variant="tertiary">Extra small title</PunkTitle>
</section>

<PunkTitle size="xsm" as="h2">Punk</PunkTitle>
<PunkTextInput
    id="dashboard-demo-input"
    label="Series title"
    v-model="demoInput" />

<div class="dashboard-button-row">
    <PunkButton>Confirm</PunkButton>
    <PunkButton variant="secondary">Cancel</PunkButton>
    <PunkButton variant="tertiary">Think</PunkButton>
</div>

</template>

<style scoped lang="css">
.dashboard-title {
    text-align: center;
}

.dashboard-typography {
    display: grid;
    gap: var(--space-lg);
    min-inline-size: 0;
    max-inline-size: 100%;
    padding-block: var(--space-xl);
}

.dashboard-button-row {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: var(--space-md);
    margin-block-start: var(--space-lg);
}
</style>
