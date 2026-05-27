<template>
  <motion.footer
    :initial="{ opacity: 0 }"
    :while-in-view="{ opacity: 1 }"
    class="footer"
  >
    <nav class="footer_nav">
      <NuxtLink class="footer_nav_logo" :to="PATHS.home">
        <img :src="logoWhite" alt="Photosnap Logo" />
      </NuxtLink>
      <ul class="footer_nav_social-media">
        <motion.li
          v-for="link in SOCIAL_LINKS"
          class="footer_nav_social-media_item"
          :key="link.type"
        >
          <shared-social-link
            :href="link.href"
            :hoverGradientColor1="link.hoverGradientColor1"
            :hoverGradientColor2="link.hoverGradientColor2"
            :type="link.type"
          />
        </motion.li>
      </ul>
      <ul class="footer_nav_internal-pages">
        <motion.li
          v-for="link in INTERNAL_PAGES"
          class="footer_nav_internal-pages_item"
          :key="link.name"
          :while-hover="{ letterSpacing: '3px', opacity: 0.3 }"
        >
          <NuxtLink class="footer_nav_internal-pages_item_link" :to="link.path">
            {{ link.name }}
          </NuxtLink>
        </motion.li>
      </ul>
    </nav>
    <div class="footer_wrapper">
      <shared-cta is-inverted class="footer_wrapper_cta"
        >Get an invite</shared-cta
      >
      <span class="footer_wrapper_copyright">
        &copy; {{ new Date().getFullYear() }}. All rights reserved.
      </span>
    </div>
  </motion.footer>
</template>
<script setup lang="ts">
import { motion } from "motion-v";

import PATHS, { INTERNAL_PAGES, SOCIAL_LINKS } from "~/utils/paths";
import logoWhite from "../assets/icons/logo-white.svg";
</script>
<style lang="scss" scoped>
.footer {
  background-color: black;
  padding: 3.5rem 2rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 7.5rem;

  * {
    color: white;
  }

  &_nav {
    display: grid;
    grid-template-rows: repeat(3, auto);
    row-gap: 2rem;
    justify-content: center;

    &_logo {
      img {
        vertical-align: middle;
      }
    }

    &_social-media {
      display: flex;
      justify-content: center;
      gap: 1rem;
    }

    &_internal-pages {
      display: flex;
      flex-direction: column;
      gap: 1.25rem;
      text-align: center;
      margin-top: 1rem;

      &_item {
        letter-spacing: 2px;

        &_link {
          display: block;

          font-size: 0.75rem;
          font-weight: bold;
          letter-spacing: inherit;
          text-decoration: none;
        }

        &_button {
          width: 100%;
        }
      }
    }
  }

  &_wrapper {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 2rem;

    &_cta {
      align-self: center;
    }

    &_copyright {
      opacity: 50.25%;
      font-size: 15px;
      text-align: center;
    }
  }
}

@media screen and (min-width: 48rem) {
  .footer {
    padding: 4rem 2.5rem;
    flex-direction: row;
    min-height: 17.75rem;
    
    &_nav {
      &_social-media {
        display: flex;
        justify-content: unset;
        gap: 1rem;
        grid-row: 3;
        margin-top: auto;
      }

      &_internal-pages {
        flex-direction: row;
        margin-top: unset;
      }
    }

    &_wrapper {
      align-items: end;
      &_cta {
        align-self: unset;
      }

      &_copyright {
        text-align: end;
      }
    }
  }
}

@media screen and (min-width: 90rem) {
  .footer {
    padding-inline: 165px;

    &_nav {
      grid-template-columns: repeat(2, auto);
      grid-template-rows: repeat(2, auto);
      column-gap: 6.875rem;

      &_internal-pages {
        flex-direction: column;
        grid-column: 2;
        grid-row: 1 / -1;
        text-align: left;
      }
    }
  }
}
</style>
