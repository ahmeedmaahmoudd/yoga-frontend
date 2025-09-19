<template>
  <div class="hero">
    <div class="hero-content">
      <h1 class="text-h2 text-green-darken-3 font-weight-bold mb-2">Tripple A</h1>
      <p class="text-subtitle-1 mb-8 light-green-text"> Breathe Deep. Move Free. Live Aligned. </p>


      <v-btn color="brown-darken-1" class="text-none px-8 py-3" size="large" elevation="0" @click="$router.push('/activities')">
        See our Activites
      </v-btn>
    </div>
  </div>
</template>

<script>
export default {
  name: 'HeroSection',
}
</script>

<style scoped>

.hero {
  background: url('@/assets/yoga-bg.jpg') no-repeat center center;
  background-size: cover;
  height: 70vh;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  z-index: 1; /* Lower than the nav drawer and app bar */
}

.hero-content {
  text-align: center;
  padding: 2rem;
  z-index: 2;
}

.v-btn {
  text-transform: none !important;
  letter-spacing: normal !important;
  border-radius: 4px;
  font-size: 1.1rem;
  background-color: #b87333 !important;
}

.light-green-text {
  color: #3c432d; /* Light green shade */
}
</style>