<template>
  <motion.button
    :class="{
      btn: true,
      'btn--inverted': props.isInverted,
    }"
    :initial="props.initial"
    :animate="props.animate"
    :while-in-view="props.whileInView"
  >
    <slot />
  </motion.button>
</template>

<script setup lang="ts">
import {
  motion,
  type LegacyAnimationControls,
  type VariantLabels,
  type VariantType,
} from "motion-v";

const props = defineProps<{
  isInverted?: boolean;
  initial?: boolean | VariantLabels | VariantType;
  animate?: VariantType | VariantLabels | LegacyAnimationControls;
  whileInView?: VariantLabels | VariantType;
}>();
</script>
<style lang="scss" scoped>
.btn {
  display: inline-block;
  background-color: black;
  text-decoration: none;
  text-transform: uppercase;
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  letter-spacing: 0.125rem;
  font-weight: bold;
  font-size: 0.75rem;
  transition: 0.3s;

  &--inverted {
    background-color: white;
    color: black;
  }

  &:hover {
    cursor: pointer;
    background-color: var(--gray);
    color: black;
  }
}
</style>
