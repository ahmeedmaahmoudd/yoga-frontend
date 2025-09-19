<!-- File: components/ActivityCard.vue -->
<template>
  <!-- Root card element that emits a 'click' event when clicked -->
  <div class="activity-card" @click="$emit('click')">
    
    <!-- Image container -->
    <div class="activity-image-container">
      <!-- Render the activity image dynamically from props -->
      <img 
        :src="activity.image_url" 
        :alt="activity.title" 
        class="activity-image" 
      />

      <!-- If the activity is marked as highlighted, show a badge -->
      <div 
        v-if="activity.is_highlighted" 
        class="activity-badge"
      >
        <!-- HighlightBadge component with custom props -->
        <HighlightBadge 
          :size="36" 
          backgroundColor="#FBBE17"
          :iconSize="20" 
        />
      </div>
    </div>

    <!-- Info section for title, level, location, and button -->
    <div class="activity-info">
      <!-- Activity title -->
      <h3 class="activity-title">{{ activity.title }}</h3>

      <!-- Display expertise level using helper method -->
      <p class="activity-type">
        Expertise Level: {{ getExpertiseLevelLabel(activity.expertise_level) }}
      </p>

      <!-- Display activity location with an icon -->
      <p class="activity-location">
        <v-icon size="small" color="#3c613e">mdi-map-marker</v-icon>
        {{ activity.location }}
      </p>

      <!-- Reusable custom button, emits a click event when clicked -->
      <CustomButtonSimple 
        label="See more" 
        color="#B6773F" 
        hoverColor="#8a5a2f" 
        @click="$emit('click')" 
      />
    </div>
  </div>
</template>

<script>
// Import child components used in this card
import HighlightBadge from '@/components/Activities/HighlightBadge.vue';
import CustomButtonSimple from '@/components/CustomButtonSimple.vue';

export default {
  name: 'ActivityCard',

  // Register imported components
  components: {
    HighlightBadge,
    CustomButtonSimple
  },

  // Props passed into this component
  props: {
    activity: {
      type: Object,
      required: true
    }
  },

  methods: {
    // Converts numeric expertise level to a readable string
    getExpertiseLevelLabel(level) {
      const levels = {
        1: 'Beginner',
        2: 'Intermediate',
        3: 'Advanced'
      };
      // Return matching label or a default if undefined
      return levels[level] || 'All Levels';
    }
  }
};
</script>

<style scoped>
/* Styles scoped to this component only */

.activity-card {
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;
  margin-bottom: 20px;
  background-color: white;
  position: relative;
}

.activity-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
}

.activity-image-container {
  height: 180px;
  position: relative;
  overflow: hidden;
}

.activity-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.activity-badge {
  position: absolute;
  top: 0px;
  left: 0px;
  z-index: 10;
}

.activity-info {
  padding: 15px;
  display: flex;
  flex-direction: column;
  align-items: center;      /* Center horizontally */
  text-align: center;       /* Center text */
}

.activity-title {
  font-size: 18px;
  margin-bottom: 8px;
  font-weight: 600;
  color: #333;
}

.activity-type,
.activity-location {
  font-size: 14px;
  color: #666;
  margin-bottom: 8px;
  display: flex;
  align-items: center;
  justify-content: center;  /* Center items horizontally */
  gap: 5px;
}

.see-more-btn {
  margin-top: 10px;
  text-transform: none;
  font-weight: 500;
}

/* Shared styles for loading, error, or empty states */
.loading-container,
.error-container,
.no-results {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 300px;
  gap: 20px;
  text-align: center;
}

/* Responsive design for smaller screens */
@media (max-width: 768px) {
  .activities-grid {
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  }

  .page-title {
    font-size: 2rem;
  }

  .page-subtitle {
    font-size: 1rem;
  }

  .filter-label {
    width: 100%;
    margin-bottom: 10px;
  }
}
</style>
