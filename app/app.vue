<template>
  <NuxtRouteAnnouncer />
  <navigation-header />
  <main>
    <NuxtPage />
  </main>
  <navigation-footer />
</template>

<style lang="scss">
@import url("https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,100..1000;1,9..40,100..1000&display=swap");

:root {
  --gray: #dfdfdf;
}

* {
  margin: 0;
  padding: 0;
  border: none;
  box-sizing: border-box;
  font-family: "DM Sans", sans-serif;
  list-style-type: none;
}

#__nuxt {
  min-height: 100vh;
}

button {
  cursor: pointer;
}
</style>
