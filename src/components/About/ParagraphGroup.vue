<template>
  <div>
    <!-- Loop through the 'paragraphs' array using v-for -->
    <!-- For each item in the array, render an AppParagraph component -->
    <!-- Pass the className prop to each AppParagraph via :class-name -->
    <!-- Use the 'text' as slot content and bind a unique key with the index -->
    <AppParagraph
      v-for="(text, index) in paragraphs"
      :key="index"
      :class-name="className"
    >
      {{ text }}
    </AppParagraph>
  </div>
</template>

<script>
// Import the AppParagraph component
import AppParagraph from './AppParagraph.vue'

export default {
  // Name of the component
  name: 'ParagraphGroup',

  // Register AppParagraph as a child component
  components: { AppParagraph },

  // Define props that this component accepts
  props: {
    // 'paragraphs' should be an array of strings (required)
    paragraphs: {
      type: Array,
      required: true
    },
    // 'className' is an optional string to set the class on each AppParagraph
    // Defaults to 'about-text' if not provided
    className: {
      type: String,
      default: 'about-text'
    }
  }
}
</script>
