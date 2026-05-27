<template>
  <motion.img
    :initial="{ opacity: 0 }"
    :animate="{ opacity: 1 }"
    :src="logo"
    alt="Photosnap Logo"
  />
</template>
<script setup lang="ts">
import { motion } from "motion-v";
import logo from "../assets/icons/logo.svg";
</script>
