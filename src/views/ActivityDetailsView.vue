<template>
  <!-- Main container for the activity detail page -->
  <div class="activity-detail-container">
    <!-- Navigation components -->
    <AppNavbar />
    <AppBreadcrumbs :customBreadcrumbs="ActivityBreadcrumbs" />

    <!-- Main content area -->
    <main class="content-container">
      <!-- Page header -->
      <header>
        <h1 class="page-title">Our Activities</h1>
      </header>

      <!-- Loading state section -->
      <section v-if="loading" class="loading-container" aria-label="Loading content">
        <v-progress-circular indeterminate color="#b17d4a" size="64" />
      </section>

      <!-- Error state section -->
      <section v-else-if="error" class="error-container" aria-label="Error message">
        <p>{{ error }}</p>
        <!-- Retry button -->
        <v-btn color="#3c613e" @click="fetchActivityDetail">Try Again</v-btn>
        <!-- Back to activities list button -->
        <v-btn color="#b17d4a" text @click="goBack">Back to Activities</v-btn>
      </section>

      <!-- Main content when data is loaded successfully -->
      <article v-else>
        <!-- Activity detail card -->
        <section class="activity-detail">
          <!-- Activity title header -->
          <header>
            <h1 class="activity-title">{{ activity.title }}</h1>
          </header>

          <!-- Activity description section -->
          <section class="activity-description">
            <p>{{ activity.description }}</p>
          </section>

          <!-- Activity image container -->
          <figure class="activity-image-container">
            <img :src="activity.image_url" :alt="'Image of ' + activity.title + ' activity'" class="activity-image" />
          </figure>

          <!-- Activity details section -->
          <section class="activity-details-section">
            <h2 class="details-title">Activity Details:</h2>

            <!-- Grid layout for activity details -->
            <div class="details-grid">
              <!-- Expertise level detail -->
              <div class="detail-item">
                <div class="detail-label">Expertise Level:</div>
                <div class="detail-value">{{ getExpertiseLevelLabel(activity.expertise_level) }}</div>
              </div>

              <!-- Capacity detail -->
              <div class="detail-item">
                <div class="detail-label">Capacity:</div>
                <div class="detail-value">{{ activity.capacity }} Persons</div>
              </div>

              <!-- Price detail -->
              <div class="detail-item">
                <div class="detail-label">Price:</div>
                <div class="detail-value">{{ activity.price }} EUR</div>
              </div>

              <!-- Schedule detail -->
              <div class="detail-item">
                <div class="detail-label">Schedule:</div>
                <div class="detail-value">{{ activity.schedule }}</div>
              </div>

              <div class="detail-item">
                <div class="detail-label">Activity type:</div>
                <div class="detail-value">
                  <router-link :to="`/activity-types/${activity.activity_type_id}`" class="activity-type-link">
                    {{ activity.activity_type }}
                  </router-link>
                </div>
              </div>


              <!-- Teaching teachers section (spans full width) -->
              <div class="detail-item full-width">
                <div class="detail-label">Taught By:</div>
                <div class="detail-value teachers-list">
                  <!-- Loop through teaching teachers and create router links -->
                  <router-link v-for="teacher in activity.teaching_teachers" :key="teacher.id"
                    :to="`/team/${teacher.id}`" class="teacher-link"
                    :aria-label="`View profile of ${teacher.first_name}`">
                    {{ teacher.first_name }}
                  </router-link>
                </div>
              </div>

              <!-- Responsible teachers section (spans full width) -->
              <div class="detail-item full-width">
                <div class="detail-label">Under Responsibility Of:</div>
                <div class="detail-value">
                  <!-- Loop through responsible teachers and create router links -->
                  <router-link v-for="teacher in activity.responsible_teachers" :key="teacher.id"
                    :to="`/team/${teacher.id}`" class="teacher-link"
                    :aria-label="`View profile of ${teacher.first_name}`">
                    {{ teacher.first_name }}
                  </router-link>
                </div>
              </div>

              <!-- Location detail (spans full width) -->
              <div class="detail-item full-width">
                <div class="detail-label">Takes Place in:</div>
                <div class="detail-value">{{ activity.location }}</div>
              </div>
            </div>
          </section>
        </section>

        <!-- Related activities section -->
        <section class="related-activities-section">
          <h2 class="section-title">Explore More Activities:</h2>

          <!-- Carousel container for related activities -->
          <div class="carousel-container">
            <!-- Scrollable wrapper for activity cards -->
            <div class="carousel-wrapper" ref="carouselWrapper">
              <div class="card-row">
                <!-- Loop through related activities and display cards -->
                <ActivityCard v-for="related in relatedActivities" :key="related.id" :activity="related"
                  class="activity-card" @click="goToActivityDetail(related.id)" />
              </div>
            </div>
          </div>
        </section>

        <!-- Back navigation -->
        <nav class="back-button-container">
          <v-btn color="#3c613e" @click="goBack" text>
            <v-icon left>mdi-arrow-left</v-icon> Back to Activities
          </v-btn>
        </nav>
      </article>
    </main>

    <!-- Footer component -->
    <AppFooter />
  </div>
</template>

<script>
// Import required components
import AppNavbar from '@/components/AppNavbar.vue'
import AppFooter from '@/components/AppFooter.vue'
import AppBreadcrumbs from '@/components/AppBreadcrumbs.vue'
import ActivityCard from '@/components/Activities/ActivityCard.vue'
import { fetchData } from '@/services/api.js'

export default {
  name: 'ActivityDetailView',
  components: {
    AppNavbar,
    AppFooter,
    AppBreadcrumbs,
    ActivityCard
  },
  data() {
    return {
      activity: {}, // Current activity data
      allActivities: [], // All activities for related activities section
      loading: true, // Loading state flag
      error: null, // Error message storage
      carouselPosition: 0, // Current position of the carousel
      carouselStep: 3 // Number of items to scroll per navigation action
    }
  },
  computed: {
    // Extract activity ID from route parameters
    activityId() {
      return parseInt(this.$route.params.id)
    },
    // Filter and sort related activities (excluding current activity)
    relatedActivities() {
      return this.allActivities.filter(a => a.id !== this.activityId).sort((a, b) =>
        a.title.toLowerCase().localeCompare(b.title.toLowerCase())
      );
    },
    // Generate meta title for SEO
    metaTitle() {
      return this.activity.title ? `${this.activity.title} | tripleA Activities` : 'Activity Details | tripleA'
    },
    // Generate teacher's full name with fallback
    ActivityTitle() {
      return this.activity.title ?
        `${this.activity.title}` :
        this.activity.id
    },
    // Dynamic breadcrumbs that include the teacher's name once loaded
    ActivityBreadcrumbs() {
      // Start with base breadcrumbs (Home and Team)
      const breadcrumbs = [
        { text: 'TRIPLE A', to: '/' },
        { text: 'CLASS', to: '/activity' }
      ]

      // Add teacher name to breadcrumbs if data is available
      if (this.activity && this.activity.title) {
        breadcrumbs.push({
          text: this.ActivityTitle.toUpperCase(),
          to: null // Current page, no link needed
        })
      }

      return breadcrumbs
    },
    // Generate meta description for SEO (limited to 155 characters)
    metaDescription() {
      if (this.activity.description) {
        // Limit description to around 155 characters
        return this.activity.description.length > 155
          ? this.activity.description.substring(0, 152) + '...'
          : this.activity.description
      }
      return 'Discover our range of activities at tripleA. Explore classes, workshops and events for all expertise levels.'
    }
  },
  // SEO and meta data configuration
  head() {
    return {
      title: this.metaTitle,
      meta: [
        // Basic meta description
        {
          name: 'description',
          content: this.metaDescription
        },
        // Open Graph meta tags for social media sharing
        {
          property: 'og:title',
          content: this.metaTitle
        },
        {
          property: 'og:description',
          content: this.metaDescription
        },
        {
          property: 'og:type',
          content: 'website'
        },
        {
          property: 'og:url',
          content: `https://triplea.com/activities/${this.activityId}`
        },
        {
          property: 'og:image',
          content: this.activity.image_url || 'https://triplea.com/default-image.jpg'
        }
      ],
      link: [
        // Canonical URL for SEO
        {
          rel: 'canonical',
          href: `https://triplea.com/activities/${this.activityId}`
        }
      ],
      script: [
        // Structured data (JSON-LD) for search engines
        {
          type: 'application/ld+json',
          json: {
            '@context': 'https://schema.org',
            '@type': 'Course',
            'name': this.activity.title,
            'description': this.activity.description,
            'provider': {
              '@type': 'Organization',
              'name': 'tripleA',
              'sameAs': 'https://triplea.com'
            },
            'offers': {
              '@type': 'Offer',
              'price': this.activity.price,
              'priceCurrency': 'EUR'
            }
          }
        }
      ]
    }
  },
  watch: {
    // Watch for route parameter changes and refetch data
    '$route.params.id': 'fetchActivityDetail',
    // Watch for activity changes and update document title
    'activity': {
      handler(newActivity) {
        if (newActivity && newActivity.title) {
          document.title = `${newActivity.title} | tripleA Activities`;
        }
      },
      deep: true
    }
  },
  // Fetch activity detail when component is created
  created() {
    this.fetchActivityDetail()
  },
  methods: {
    // Fetch activity detail data from API
    async fetchActivityDetail() {
      this.loading = true
      this.error = null
      try {
        // Fetch specific activity data
        const data = await fetchData(`activities/${this.activityId}`)
        this.activity = data

        // Set page title once we have activity data
        document.title = `${this.activity.title} | tripleA Activities`

        // Fetch all activities for related activities section
        const allActivitiesData = await fetchData('activities')
        this.allActivities = allActivitiesData
      } catch (err) {
        console.error(err)
        this.error = 'Failed to load activity details. Please try again later.'
        document.title = 'Activity Not Found | tripleA'
      } finally {
        this.loading = false
      }
    },
    // Convert numeric expertise level to readable label
    getExpertiseLevelLabel(level) {
      const labels = {
        1: 'Beginner',
        2: 'Intermediate',
        3: 'Advanced'
      }
      return labels[level] || 'All Levels'
    },
    // Navigate to a specific activity detail page
    goToActivityDetail(id) {
      this.$router.push(`/activities/${id}`)
      this.carouselPosition = 0 // Reset carousel position
      window.scrollTo(0, 0) // Scroll to top of page
    },
    // Navigate back to activities list
    goBack() {
      this.$router.push('/activities')
    },
    // Navigate carousel to previous items
    prevSlide() {
      const wrapper = this.$refs.carouselWrapper
      const cardWidth = 270 // Width of each activity card
      const visibleWidth = wrapper.offsetWidth
      const scrollAmount = Math.min(this.carouselStep * cardWidth, visibleWidth)
      this.carouselPosition = Math.max(0, this.carouselPosition - scrollAmount)
      wrapper.scrollTo({ left: this.carouselPosition, behavior: 'smooth' })
    },
    // Navigate carousel to next items
    nextSlide() {
      const wrapper = this.$refs.carouselWrapper
      const cardWidth = 270 // Width of each activity card
      const visibleWidth = wrapper.offsetWidth
      const scrollAmount = Math.min(this.carouselStep * cardWidth, visibleWidth)
      const maxScrollLeft = wrapper.scrollWidth - wrapper.offsetWidth
      this.carouselPosition = Math.min(maxScrollLeft, this.carouselPosition + scrollAmount)
      wrapper.scrollTo({ left: this.carouselPosition, behavior: 'smooth' })
    }
  },
  // Route guard - executed before entering the route for the first time
  beforeRouteEnter(to, from, next) {
    next(() => {
      // Set a default title initially before data is loaded
      document.title = 'Activity Details | tripleA';

    });
  },
  // Route guard - executed when route updates (same component, different params)
  beforeRouteUpdate(to, from, next) {
    // Keep a generic title until we have actual data
    document.title = 'Activity Details | tripleA';
    next();
  }
}
</script>


<style scoped>
/* Main container styles */
.activity-detail-container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: #f9f9f9;
  padding-top: 70px;
  /* Account for fixed navbar */
}

/* Content wrapper with max width and centering */
.content-container {
  max-width: 1200px;
  width: 100%;
  margin: 0 auto;
  padding: 20px;
  flex: 1;
}

/* Main page title styling */
.page-title {
  color: #b17d4a;
  font-size: 2.5rem;
  font-weight: 500;
  text-align: center;
  margin-bottom: 40px;
  margin-top: 10px;
  text-shadow: 0 4px 4px rgba(0, 0, 0, 0.25);
}

/* Activity detail card container */
.activity-detail {
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  margin-bottom: 40px;
  /* Reduced margin to bring related section closer */
}

/* Activity title within the detail card */
.activity-title {
  color: #3c613e;
  font-size: 2rem;
  padding: 30px;
  text-align: center;
  margin: 0;
  border-bottom: 1px solid #eee;
}

/* Activity description section */
.activity-description {
  padding: 30px;
  font-size: 1.1rem;
  line-height: 1.6;
  color: #333;
  max-width: 900px;
  margin: 0 auto;
  text-align: center;
}

/* Activity image container */
.activity-image-container {
  height: 400px;
  overflow: hidden;
  margin: 0 30px 30px;
  border-radius: 8px;
}

/* Activity image styling */
.activity-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* Activity details section container */
.activity-details-section {
  padding: 0 30px 30px;
  border-top: 1px solid #eee;
}

/* Details section title */
.details-title {
  color: #3c613e;
  font-size: 1.5rem;
  margin: 30px 0 20px;
}

/* Grid layout for activity details */
.details-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

/* Individual detail item container */
.detail-item {
  display: flex;
  flex-direction: row;
}

/* Full width detail items (spans all columns) */
.full-width {
  grid-column: span 3;
}

/* Detail label styling */
.detail-label {
  font-weight: 600;
  color: #666;
  margin-bottom: 5px;
}

/* Detail value styling */
.detail-value {
  color: #333;
  margin-left: 10px;
}

/* Teachers list container */
.teachers-list {
  display: flex;
  gap: 10px;
}

/* Teacher link styling */
.teacher-link {
  color: #4682b4;
  text-decoration: none;
}

/* Add comma after each teacher link except the last one */
.teacher-link:after {
  content: ',';
}

.teacher-link:last-child:after {
  content: '';
}

/* Related activities section (transparent background) */
.related-activities-section {
  margin-top: 40px;
}

/* Carousel container for horizontal scrolling */
.carousel-container {
  position: relative;
  overflow: hidden;
  width: 100%;
}

/* Carousel wrapper with horizontal scroll */
.carousel-wrapper {
  overflow-x: auto;
  scroll-behavior: smooth;
}

/* Horizontal row of activity cards */
.card-row {
  display: flex;
  gap: 16px;
  padding: 0 24px;
  width: max-content;
}

/* Individual activity card in carousel */
.activity-card {
  flex: 0 0 auto;
  width: 270px;
}

/* Carousel navigation controls */
.carousel-navigation {
  position: static;
  /* Remove absolute positioning */
  display: flex;
  justify-content: center;
  gap: 20px;
  margin-top: 20px;
}

/* Section title for related activities */
.section-title {
  color: #3c613e;
  font-size: 1.5rem;
  margin-bottom: 25px;
}

/* Activities carousel container */
.activities-carousel {
  position: relative;
  padding-bottom: 50px;
  /* Add space for the navigation controls */
}

/* Activities wrapper with hidden scrollbar */
.activities-wrapper {
  display: flex;
  gap: 20px;
  overflow-x: hidden;
  /* Changed from auto to hidden to control scrolling via JS */
  padding: 10px 0;
  scroll-behavior: smooth;
  scrollbar-width: none;
  /* Firefox */
  -ms-overflow-style: none;
  /* IE and Edge */
}

/* Hide scrollbar for webkit browsers */
.activities-wrapper::-webkit-scrollbar {
  display: none;
  /* Chrome, Safari, Opera */
}

/* Related activity card styling */
.related-activity-card {
  min-width: 250px;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;
  cursor: pointer;
  background-color: white;
}

/* Hover effect for related activity cards */
.related-activity-card:hover {
  transform: translateY(-5px);
}

/* Related activity image container */
.related-activity-image-container {
  height: 160px;
  overflow: hidden;
  position: relative;
}

/* Related activity image */
.related-activity-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* Badge overlay on related activity images */
.related-activity-badge {
  position: absolute;
  top: 10px;
  left: 10px;
  width: 30px;
  height: 30px;
  background-color: rgba(255, 255, 255, 0.8);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* Related activity card content */
.related-activity-info {
  padding: 15px;
}

/* Related activity title */
.related-activity-title {
  font-size: 1.1rem;
  margin-bottom: 5px;
  color: #333;
}

/* Related activity expertise level */
.related-activity-level {
  font-size: 0.9rem;
  margin-bottom: 10px;
  color: #666;
}

/* See more button styling */
.see-more-btn {
  width: 100%;
  color: white !important;
}

/* Carousel navigation positioned at bottom center */
.carousel-navigation {
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 20px;
  margin-top: 20px;
}

/* Carousel control button styling */
.carousel-control {
  background-color: #3c613e !important;
  color: white !important;
}

/* Back button container */
.back-button-container {
  display: flex;
  justify-content: center;
  padding: 20px 0 30px;
}

/* Loading and error state containers */
.loading-container,
.error-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 400px;
  gap: 20px;
}

/* Mobile responsive styles */
@media (max-width: 768px) {

  /* Single column grid on mobile */
  .details-grid {
    grid-template-columns: 1fr;
  }

  /* Full width items span single column on mobile */
  .full-width {
    grid-column: span 1;
  }

  /* Smaller activity title on mobile */
  .activity-title {
    font-size: 1.7rem;
    padding: 20px;
  }

  /* Smaller image container on mobile */
  .activity-image-container {
    height: 250px;
    margin: 0 15px 15px;
  }

  /* Smaller page title on mobile */
  .page-title {
    font-size: 2rem;
  }

  /* Adjusted description padding and font size on mobile */
  .activity-description {
    padding: 20px;
    font-size: 1rem;
  }

  /* Smaller section titles on mobile */
  .details-title,
  .section-title {
    font-size: 1.3rem;
  }
}
</style>