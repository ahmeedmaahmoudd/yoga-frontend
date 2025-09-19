<template>
  <!-- The template renders a <p> element -->
  <!-- It uses the dynamic :class binding to apply the className prop -->
  <!-- <slot /> allows content passed between the component tags to be rendered here -->
  <p :class="className">
    <slot />
  </p>
</template>

<script>
export default {
  // The name of the component, used for debugging and sometimes in tools or parent components
  name: 'AppParagraph',

  // Props allow data to be passed into the component from a parent
  props: {
    // className is a prop of type String
    // It allows the parent component to pass a custom CSS class to style the <p> element
    // If no className is provided, it defaults to 'about-text'
    className: {
      type: String,
      default: 'about-text'
    }
  }
}
</script>
