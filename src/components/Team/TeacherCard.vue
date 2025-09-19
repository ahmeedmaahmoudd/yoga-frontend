<template>
  <!-- Card container that emits a 'click' event when clicked -->
  <div 
    class="team-member-card"
    @click="$emit('click')"
  >
    <div class="card-content">
      
      <!-- Image section -->
      <div class="image-container">
        <!-- Teacher's image with alt text using their first name -->
        <img 
          :src="teacher.image_url" 
          :alt="teacher.first_name" 
          class="teacher-image"
        >
      </div>

      <!-- Info section containing the teacher's name and position -->
      <div class="teacher-info">
        <h3 class="teacher-name">{{ teacher.first_name }}</h3>
        <p class="teacher-position">{{ teacher.position_title }}</p>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'TeacherCard', // Component name

  // Define the props the component accepts
  props: {
    teacher: {
      type: Object,
      required: true // Expects a teacher object with image_url, first_name, and position_title
    }
  }
}
</script>

<style scoped>
/* Root card styles */
.team-member-card {
  border-radius: 10px; /* Rounded corners */
  overflow: hidden; /* Clip image/content overflow */
  box-shadow: 0 3px 6px rgba(0, 0, 0, 0.1); /* Subtle shadow */
  transition: transform 0.3s ease, box-shadow 0.3s ease; /* Smooth animation */
  cursor: pointer; /* Indicate clickability */
  background-color: white; /* Card background */
}

/* Elevate card slightly on hover */
.team-member-card:hover {
  transform: translateY(-5px); /* Raise the card */
  box-shadow: 0 6px 12px rgba(0, 0, 0, 0.15); /* Stronger shadow */
}

/* Internal content layout */
.card-content {
  height: 100%;
  display: flex;
  flex-direction: column; /* Stack image and info vertically */
}

/* Image container styles */
.image-container {
  height: 220px;
  overflow: hidden; /* Hide image overflow */
}

/* Teacher image styling */
.teacher-image {
  width: 100%;
  height: 100%;
  object-fit: cover; /* Crop and fill image area */
}

/* Text info styles */
.teacher-info {
  padding: 15px;
  text-align: center;
  border-bottom-left-radius: 10px;
  border-bottom-right-radius: 10px;
}

/* Teacher name styling */
.teacher-name {
  color: #b17d4a; /* Accent color */
  font-size: 1.3rem;
  margin-bottom: 5px;
}

/* Teacher position styling */
.teacher-position {
  color: #283618; /* Dark earthy tone */
}
</style>
