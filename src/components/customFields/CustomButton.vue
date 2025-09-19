<!-- File: src/components/CustomButton.vue -->
<template>
  <!-- Vuetify button with dynamic properties and custom styling -->
  <v-btn
    :color="color"                
    class="custom-button"         
    :disabled="disabled"          
    :type="type"                  
    @click="handleClick"          
  >
    {{ label }}                   <!-- Button text label -->
  </v-btn>
</template>

<script setup>
// Use <script setup> API from Vue 3

// Define component props
// eslint-disable-next-line no-undef
const props = defineProps({
  label: {
    type: String,
    required: true              // Label is required for every button
  },
  onClick: {
    type: Function,
    required: true              // Requires a function to handle click
  },
  color: {
    type: String,
    default: '#b17d4a'          // Default color (brown/gold tone)
  },
  disabled: {
    type: Boolean,
    default: false              // Button is enabled by default
  },
  type: {
    type: String,
    default: 'button'           // Default HTML type is "button"
  }
})

// Handle click and call the provided onClick function if not disabled
const handleClick = (event) => {
  if (!props.disabled) {
    props.onClick(event)
  }
}
</script>

<style scoped>
/* Scoped styles apply only to this component */

/* Base custom button style */
.custom-button {
  color: white !important;        /* Override default text color */
  font-size: 1.1rem;              /* Slightly larger font */
  font-weight: 500;               /* Medium-bold text */
  padding: 12px 24px;             /* Vertical and horizontal padding */
  text-transform: none;           /* Keep original casing (no uppercase) */
  width: auto;                    /* Don't stretch the button */
  min-width: unset;               /* Allow flexible width */

  display: inline-flex;           /* Center content inside the button */
  justify-content: center;
  align-items: center;

  transition: all 0.3s ease;      /* Smooth animation on hover */
  border-radius: 8px;             /* Rounded corners */
}

/* Hover effect for button */
.custom-button:hover {
  background-color: #774d17 !important;  /* Darker hover background */
  color: white !important;               /* Maintain white text */
}

/* Style transition for inner content */
.custom-button .v-btn__content {
  transition: all 0.3s ease;     /* Smooth size change */
}

/* Slightly grow text size on hover for interaction feedback */
.custom-button:hover .v-btn__content {
  font-size: 1.2rem;
}
</style>
