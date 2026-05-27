<template>
  <nav class="nav">
    <NuxtLink class="nav_logo" :to="PATHS.home">
      <motion.img
        :initial="{ opacity: 0 }"
        :animate="{ opacity: 1 }"
        :src="logo"
        alt="Photosnap Logo"
      />
    </NuxtLink>
    <motion.button
      class="nav_menu-toggler"
      type="button"
      :initial="{ opacity: 0 }"
      :animate="{ opacity: 1 }"
      @click="isMenuOpen = !isMenuOpen"
    >
      <img :src="isMenuOpen ? closeIcon : burgerIcon" alt="Open menu" />
    </motion.button>
    <AnimatePresence>
      <motion.ul
        v-if="isMenuOpen"
        class="nav_menu"
        :initial="{ opacity: 0 }"
        :while-in-view="{ opacity: 1 }"
        :exit="{ opacity: 0 }"
      >
        <motion.li
          v-for="link in INTERNAL_PAGES"
          class="nav_menu_item"
          :key="link.name"
          :while-hover="{ letterSpacing: '4px', opacity: 0.3 }"
        >
          <NuxtLink class="nav_menu_item_link" :to="link.path">
            {{ link.name }}
          </NuxtLink>
        </motion.li>
        <motion.li
          class="nav_menu_item"
          :initial="{ opacity: 0 }"
          :animate="{ opacity: 1 }"
        >
          <shared-button class="nav_menu_item_button">
            Get an invite
          </shared-button>
        </motion.li>
      </motion.ul>
    </AnimatePresence>
    <shared-button
      class="nav_invite-btn"
      :initial="{ opacity: 0 }"
      :animate="{ opacity: 1 }"
    >
      Get an invite
    </shared-button>
  </nav>
</template>
<script setup lang="ts">
import { motion } from "motion-v";

import logo from "../assets/icons/logo.svg";
import burgerIcon from "../assets/icons/burger.svg";
import closeIcon from "../assets/icons/close.svg";

import PATHS, { INTERNAL_PAGES } from "../utils/paths";

const isMenuOpen = ref(false);

const menuListener = () => {
  if (window.innerWidth >= 768) {
    isMenuOpen.value = true;
  }
};

onMounted(() => {
  menuListener();
  window.addEventListener("resize", menuListener);
});

onUnmounted(() => {
  window.removeEventListener("resize", menuListener);
});
</script>
<style lang="scss" scoped>
.nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem 1.5rem;
  min-height: 4.5rem;
  position: sticky;
  top: 0;
  background-color: white;

  &_logo {
    img {
      vertical-align: middle;
    }
  }

  &_menu-toggler {
    background-color: transparent;
    display: inline-block;
  }

  &_menu {
    background-color: white;
    position: absolute;
    top: 100%;
    left: 0;
    width: 100%;
    display: flex;
    flex-direction: column;
    gap: 1.25rem;
    padding: 2rem;

    &_item {
      letter-spacing: 2.5px;

      &:last-child {
        padding-top: 1.25rem;
        border-top: solid 1px rgba(0, 0, 0, 0.25);
      }

      &_link {
        display: block;
        text-align: center;
        color: black;
        font-size: 15px;
        font-weight: bold;
        letter-spacing: inherit;
        text-decoration: none;
      }

      &_button {
        width: 100%;
      }
    }
  }

  &_invite-btn {
    display: none;
  }
}

@media screen and (min-width: 48rem) {
  .nav {
    padding-inline: 2.5rem;
    justify-content: space-between;
    position: static;
    &_menu-toggler {
      display: none;
    }

    &_menu {
      position: static;
      flex-direction: unset;
      align-items: center;
      width: fit-content;
      gap: 37px;
      padding: 0;
      &_item {
        &:last-child {
          display: none;
        }
      }
    }

    &_invite-btn {
      display: unset;
    }
  }
}

@media screen and (min-width: 90rem) {
  .nav {
    padding-inline: 165px;
  }
}
</style>
