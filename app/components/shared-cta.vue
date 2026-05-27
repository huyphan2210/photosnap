<template>
  <NuxtLink
    :class="{ cta: true, 'cta--inverted': props.isInverted }"
    :to="props.to"
  >
    <motion.span
      :initial="props.initial"
      :animate="props.animate"
      :while-in-view="props.whileInView"
    >
      <slot />
      <img
        :src="props.isInverted ? rightArrowWhiteIcon : rightArrowIcon"
        alt="Right Arrow"
      />
    </motion.span>
  </NuxtLink>
</template>
<script setup lang="ts">
import {
  motion,
  type LegacyAnimationControls,
  type VariantLabels,
  type VariantType,
} from "motion-v";

import rightArrowIcon from "../assets/icons/right-arrow.svg";
import rightArrowWhiteIcon from "../assets/icons/right-arrow-white.svg";

import type {
  RouteLocationAsPathGeneric,
  RouteLocationAsRelativeGeneric,
} from "vue-router";

const props = defineProps<{
  isInverted?: boolean;
  to?: string | RouteLocationAsRelativeGeneric | RouteLocationAsPathGeneric;
  initial?: boolean | VariantLabels | VariantType;
  animate?: VariantType | VariantLabels | LegacyAnimationControls;
  whileInView?: VariantLabels | VariantType;
}>();
</script>
<style lang="scss" scoped>
.cta {
  color: black;
  * {
    transition: all 0.3s ease;
  }
  span {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    text-decoration: none;
    text-transform: uppercase;
    font-weight: bold;
    font-size: 0.75rem;
    letter-spacing: 2px;
    color: inherit;

    &::after {
      position: absolute;
      transition: all 0.3s ease;
      content: "";
      bottom: 0;
      left: 0;
      width: calc(100% - 3.75rem);
      height: 1px;
      transform: scaleX(0);
      transform-origin: left;
      background-color: currentColor;
    }
  }

  &:hover {
    cursor: pointer;
    span {
      &::after {
        transform: scaleX(1);
      }

      img {
        transform: translateX(0.25rem);
      }
    }
  }

  &--inverted {
    color: white;
  }
}
</style>
