<template> 
  <div
    class="highlight-badge"
    :style="{
      width: size + 'px',
      height: size + 'px',
      backgroundColor: backgroundColor
    }"
  >
    <img 
      :src="require('@/assets/material-symbols--star.png')" 
      alt="star" 
      :style="{ width: iconSize + 'px', height: iconSize + 'px', filter: 'invert(20%)' }" 
    />
  </div>
</template>

<script>
export default {
  name: 'HighlightBadge',
  props: {
    size: {
      type: Number,
      default: 36
    },
    backgroundColor: {
      type: String,
      default: '#FBBE17' // Yellow background
    },
    iconSize: {
      type: Number,
      default: 20
    }
  }
}
</script>

<style scoped>
.highlight-badge {
  position: absolute;
  top: 12px;
  left: 12px;
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.15);
  z-index: 10;
}
</style>
