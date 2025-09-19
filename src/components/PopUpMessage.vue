<template>
  <teleport to="body">
    <transition name="fade">
      <div v-if="visible" class="popup-overlay">
        <div class="popup-container">
          <div class="popup-content">
            <h2 class="popup-title">{{ title }}</h2>
            <p class="popup-message">{{ message }}</p>
            <button @click="$emit('close')" class="popup-button">
              {{ buttonText }}
            </button>
          </div>
        </div>
      </div>
    </transition>
  </teleport>
</template>

<script>
export default {
  name: 'PopUpMessage',
  props: {
    visible: {
      type: Boolean,
      default: false
    },
    title: {
      type: String,
      default: 'Message Sent'
    },
    message: {
      type: String,
      default: 'We\'ve received your message and will get back to you soon'
    },
    buttonText: {
      type: String,
      default: 'Done'
    }
  },
  emits: ['close']
}
</script>

<style>
/* Add this CSS to your component or main stylesheet */
.popup-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  padding: 1rem;
}

.popup-container {
  background-color: #f0fdf4; /* Light green background */
  border-radius: 0.5rem;
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
  width: 100%;
  max-width: 360px;
  overflow: hidden;
}

.popup-content {
  padding: 1.5rem;
  text-align: center;
}

.popup-title {
  font-size: 1.25rem;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 0.5rem;
}

.popup-message {
  color: #4b5563;
  margin-bottom: 1.25rem;
}

.popup-button {
  background-color: #d97706; /* Amber color */
  color: white;
  font-weight: 500;
  padding: 0.5rem 2rem;
  border-radius: 0.25rem;
  border: none;
  cursor: pointer;
  transition: background-color 0.2s;
}

.popup-button:hover {
  background-color: #b45309;
}

/* Transitions */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(-20px);
}
</style>