<template>
  <v-app>
    <router-view></router-view>
  </v-app>
</template>

<script>
export default {
  name: 'App',
}
</script>

<style>
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap');

:root {
  --primary-green: #2E7D32;
  --accent-brown: #b87333;
}

* {
  font-family: 'Poppins', sans-serif;
}

.text-green-darken-3 {
  color: var(--primary-green) !important;
}

.text-brown-darken-1 {
  color: var(--accent-brown) !important;
}
</style>