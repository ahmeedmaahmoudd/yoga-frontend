<template>
  <div class="services-bg">
    <v-container class="py-12">
      <h2 class="text-h4 mb-10 font-weight-bold service-title">What Do we Do?</h2>
      
      <v-row>
        <!-- First row -->
        <v-col cols="12" md="6" class="mb-8">
          <div class="service-icon-wrapper mb-4">
            <img src="@/assets/yoga-icon.png" alt="Yoga Icon" class="service-image" />
          </div>
          <h3 class="text-h6 font-weight-bold text-green-darken-3 mb-2">Guided Yoga Classes</h3>
          <p class="text-body-1">Online and in-person sessions for all levels, from beginner to advanced, led by certified instructors.</p>
        </v-col>
        
        <v-col cols="12" md="6" class="mb-8">
          <div class="service-icon-wrapper mb-4">
            <img src="@/assets/meditation-icon.png" alt="Meditation Icon" class="service-image" />
          </div>
          <h3 class="text-h6 font-weight-bold text-green-darken-3 mb-2">Mindfulness & Meditation</h3>
          <p class="text-body-1">Meditation practices and breathwork sessions to calm the mind, reduce stress, and improve focus.</p>
        </v-col>
        
        <!-- Second row -->
        <v-col cols="12" md="6">
          <div class="service-icon-wrapper mb-4">
            <img src="@/assets/workshop-icon.png" alt="Workshop Icon" class="service-image" />
          </div>
          <h3 class="text-h6 font-weight-bold text-green-darken-3 mb-2">Workshops & Retreats</h3>
          <p class="text-body-1">Deep-dive events into yoga philosophy, posture alignment, and self-growth—locally or in serene retreat locations.</p>
        </v-col>
        
        <v-col cols="12" md="6">
          <div class="service-icon-wrapper mb-4">
            <img src="@/assets/wellness-icon.png" alt="Wellness Icon" class="service-image" />
          </div>
          <h3 class="text-h6 font-weight-bold text-green-darken-3 mb-2">Wellness & Lifestyle Coaching</h3>
          <p class="text-body-1">Personalized guidance on integrating yoga, nutrition, and holistic habits into your daily life.</p>
        </v-col>
      </v-row>
    </v-container>
  </div>
</template>

<script>
export default {
  name: 'ServicesGrid'
}
</script>

<style scoped>
.services-bg {
  background-color: white;
}

.service-title {
  color: #b87333;
}

.service-icon-wrapper {
  width: 50px;
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.service-image {
  width: 100%;
  height: auto;
  max-height: 48px;
}

.text-body-1 {
  color: #283618 !important;
}

</style>