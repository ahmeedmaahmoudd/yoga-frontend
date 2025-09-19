<template>
  <v-btn
    class="custom-btn-simple text-white"
    :style="{ backgroundColor: color }"
    elevation="0"
    @click.stop="handleClick"
  >
    {{ label }}
  </v-btn>
</template>

<script>
export default {
  name: 'CustomButtonSimple',
  props: {
    label: {
      type: String,
      default: 'Click me',
    },
    color: {
      type: String,
      default: '#B6773F',
    },
    hoverColor: {
      type: String,
      default: '#8a5a2f',
    }
  },
  methods: {
    handleClick() {
      this.$emit('click');
    }
  }
}
</script>

<style scoped>
.custom-btn-simple {
  transition: background-color 0.3s ease;
}

.custom-btn-simple:hover {
  background-color: v-bind(hoverColor) !important;
}
</style>

<style scoped>
.custom-btn-simple {
  transition: background-color 0.3s ease;
}

.custom-btn-simple:hover {
  background-color: #8a5a2f !important;
}
</style>
