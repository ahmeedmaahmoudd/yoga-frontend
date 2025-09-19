<!-- File: ActivityTypeCard.vue -->
<template>
  <div class="activity-type-card">
    <!-- Main card container with flex layout and white background -->
    <div class="card-container d-flex flex-row rounded-lg overflow-hidden" style="background-color: white;">
      
      <!-- Image Section (left side of the card) -->
      <div class="card-image" style="width: 50%; max-height: 250px; overflow: hidden;">
        <!-- Vuetify image component to render the image, filling the full height -->
        <v-img 
          :src="activityType.image_url" 
          :alt="activityType.typename" 
          height="100%" 
          cover 
          class="h-100"
        ></v-img>
      </div>

      <!-- Content Section (right side of the card) -->
      <div class="card-content d-flex flex-column justify-space-between" style="width: 50%; padding: 20px;">
        
        <!-- Top: Title and short description -->
        <div>
          <!-- Activity type name -->
          <h3 class="text-h5 font-weight-bold mb-2" style="color: #3C673F;">
            {{ activityType.typename }}
          </h3>

          <!-- Short description -->
          <p class="text-body-1 mb-4">
            {{ activityType.short_description }}
          </p>
        </div>

        <!-- Bottom: Call-to-action button -->
        <div class="card-actions d-flex justify-space-between">
          <!-- Custom button to navigate to details -->
          <CustomButtonSimple 
            label="See more" 
            color="#B6773F" 
            hoverColor="#8a5a2f" 
            @click="exploreClasses" 
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
// Import the reusable button component
import CustomButtonSimple from '@/components/CustomButtonSimple.vue'

export default {
  name: 'ActivityTypeCard',

  // Register the imported component
  components: {
    CustomButtonSimple
  },

  // Define props received from parent
  props: {
    activityType: {
      type: Object,
      required: true
    }
  },

  methods: {
    // Navigate to the activity type detail page when "See more" is clicked
    exploreClasses() {
      this.$router.push(`/activity-types/${this.activityType.id}`);
    }

    // Note: seeMore() is unused and can be removed for cleanup
  }
}
</script>

<style scoped>
/* Root card element styling */
.activity-type-card {
  height: 100%;
  transition: transform 0.3s ease;
}

/* Hover effect to elevate the card */
.activity-type-card:hover {
  transform: translateY(-5px);
}

/* Card container styles */
.card-container {
  height: 100%;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1); /* Subtle shadow */
  border-radius: 8px;
}

/* Vuetify button text styling */
.v-btn {
  text-transform: none;
  font-weight: 500;
}

/* Custom button colors */
.custom-btn {
  background-color: #B6773F;
}

.custom-btn:hover {
  background-color: #8a5a2f; /* Darker shade for hover effect */
}
</style>
