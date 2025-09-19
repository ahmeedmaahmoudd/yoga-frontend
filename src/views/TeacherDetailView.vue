<template>
  <!-- Main container for the teacher detail page -->
  <div class="teacher-detail-container">
    <!-- Page header with navigation -->
    <header>
      <AppNavbar />
    </header>

    <!-- Main content area -->
    <main class="content-container">
      <!-- Breadcrumb navigation showing current page location -->
      <AppBreadcrumbs :customBreadcrumbs="teacherBreadcrumbs" />
      
      <!-- Page title -->
      <h1 class="page-title">Our Team</h1>

      <!-- Loading state: Show spinner while fetching data -->
      <section v-if="loading" class="loading-container" aria-label="Loading content">
        <v-progress-circular indeterminate color="#b17d4a" size="64"></v-progress-circular>
      </section>

      <!-- Error state: Show error message and retry options -->
      <section v-else-if="error" class="error-container" aria-label="Error message">
        <p>{{ error }}</p>
        <!-- Button to retry fetching teacher data -->
        <v-btn color="#3c613e" @click="fetchTeacherDetail">Try Again</v-btn>
        <!-- Button to navigate back to team list -->
        <v-btn color="#b17d4a" text @click="goBack">Back to Team List</v-btn>
      </section>

      <!-- Success state: Display teacher profile and related activities -->
      <article v-else class="teacher-profile-container">
        <!-- Teacher profile information card -->
        <section class="teacher-profile">
          <div class="teacher-header">
            <!-- Teacher profile image -->
            <figure class="teacher-image-container">
              <img :src="teacher.image_url" :alt="teacher.first_name + ' ' + (teacher.last_name || '') + ' - ' + teacher.position_title" class="teacher-image">
            </figure>
            <!-- Teacher basic information and biography -->
            <div class="teacher-info">
              <!-- Teacher's full name -->
              <h2 class="teacher-name">{{ teacher.first_name + ' ' + (teacher.last_name || '') }}</h2>
              <!-- Teacher's position/job title -->
              <p class="teacher-position">{{ teacher.position_title }}</p>
              <!-- Teacher's biography split into paragraphs -->
              <div class="teacher-bio">
                <p v-for="(paragraph, index) in bioParagraphs" :key="index">{{ paragraph }}</p>
              </div>
              <!-- Teacher's contact information -->
              <div class="teacher-contact">
                <p><strong>Email:</strong> <a :href="`mailto:${teacher.email}`" aria-label="Send email to this teacher">{{ teacher.email }}</a></p>
              </div>
            </div>
          </div>
        </section>

        <!-- Section for activities taught by this teacher -->
        <section class="activities-section" v-if="teachingActivities.length > 0">
          <h3 class="activities-title">Activities taught by me:</h3>
          <div class="activities-grid">
            <!-- Loop through and display each teaching activity as a clickable card -->
            <ActivityCard
              v-for="activity in teachingActivities"
              :key="activity.id"
              :activity="activity"
              @click="goToActivityDetail(activity.id)"
            />
          </div>
        </section>

        <!-- Section for activities under this teacher's responsibility -->
        <section class="activities-section" v-if="responsibleActivities.length > 0">
          <h3 class="activities-title">Activities under my responsibility:</h3>
          <div class="activities-grid">
            <!-- Loop through and display each responsible activity as a clickable card -->
            <ActivityCard
              v-for="activity in responsibleActivities"
              :key="activity.id"
              :activity="activity"
              @click="goToActivityDetail(activity.id)"
            />
          </div>
        </section>

        <!-- Navigation back to team page -->
        <nav class="back-button-container">
          <v-btn color="#3c613e" @click="goBack" text>
            <v-icon left>mdi-arrow-left</v-icon> Back to Team
          </v-btn>
        </nav>
      </article>
    </main>

    <!-- Page footer -->
    <footer>
      <AppFooter />
    </footer>
  </div>
</template>

<script>
// Import required components and services
import AppNavbar from '@/components/AppNavbar.vue'
import AppFooter from '@/components/AppFooter.vue'
import ActivityCard from '@/components/Activities/ActivityCard.vue'
import AppBreadcrumbs from '@/components/AppBreadcrumbs.vue' // Import the breadcrumbs component
import { fetchData } from '@/services/api.js'

export default {
  name: 'TeacherDetailView',
  // Register all components used in this view
  components: {
    AppNavbar,
    AppFooter,
    ActivityCard,
    AppBreadcrumbs // Register the component
  },
  // Component's reactive data properties
  data() {
    return {
      teacher: {}, // Store teacher information from API
      loading: true, // Track loading state for UI
      error: null // Store any error messages
    }
  },
  // Computed properties that derive values from data
  computed: {
    // Extract teacher ID from route parameters and convert to integer
    teacherId() {
      return parseInt(this.$route.params.id)
    },
    // Split teacher's bio into paragraphs for better display
    bioParagraphs() {
      return this.teacher.bio ? this.teacher.bio.split('\n\n') : []
    },
    // Get activities that this teacher teaches (with fallback to empty array)
    teachingActivities() {
      return this.teacher.teaching_activities || []
    },
    // Get activities that this teacher is responsible for (with fallback to empty array)
    responsibleActivities() {
      return this.teacher.responsible_activities || []
    },
    // Generate teacher's full name with fallback
    teacherFullName() {
      return this.teacher.first_name ? 
        `${this.teacher.first_name} ${this.teacher.last_name || ''}`.trim() : 
        'Team Member'
    },
    // Dynamic breadcrumbs that include the teacher's name once loaded
    teacherBreadcrumbs() {
      // Start with base breadcrumbs (Home and Team)
      const breadcrumbs = [
        { text: 'TRIPLE A', to: '/' },
        { text: 'TEAM', to: '/team' }
      ]

      // Add teacher name to breadcrumbs if data is available
      if (this.teacher && this.teacher.first_name) {
        breadcrumbs.push({
          text: this.teacherFullName.toUpperCase(),
          to: null // Current page, no link needed
        })
      }

      return breadcrumbs
    },
    // Generate SEO-friendly meta description
    metaDescription() {
      // Return empty if no teacher data loaded yet
      if (!this.teacher.first_name) return ''
      
      // Start with basic teacher info
      let description = `${this.teacherFullName} is a ${this.teacher.position_title || 'team member'} at tripleA.`
      
      // Add teaching activities info if available
      if (this.teachingActivities.length) {
        description += ` Teaching ${this.teachingActivities.length} classes including ${this.teachingActivities[0].name}.`
      }
      
      // Add bio excerpt if there's remaining character space
      if (this.bioParagraphs.length && this.bioParagraphs[0]) {
        // Calculate remaining characters for SEO description (160 char limit)
        const remainingChars = 155 - description.length
        if (remainingChars > 20) { // Only add if we have space for meaningful content
          const excerpt = this.bioParagraphs[0].substring(0, remainingChars)
          description += ` ${excerpt}${excerpt.length < this.bioParagraphs[0].length ? '...' : ''}`
        }
      }
      
      return description.substring(0, 160) // Keep under 160 chars for SEO
    }
  },
  // Lifecycle hook: called when component instance is created
  created() {
    this.fetchTeacherDetail()
  },
  // Lifecycle hook: called when component is mounted to DOM
  mounted() {
    this.updateMetaTags()
  },
  // Lifecycle hook: called after component data changes and DOM updates
  updated() {
    this.updateMetaTags()
  },
  // Component methods
  methods: {
    // Fetch teacher details from API
    async fetchTeacherDetail() {
      this.loading = true
      this.error = null
      try {
        // Call API service to get teacher data by ID
        const data = await fetchData(`teachers/${this.teacherId}`)
        this.teacher = data
        this.updateMetaTags() // Update SEO tags after data loads
      } catch (err) {
        // Handle API errors
        console.error('Error fetching teacher details:', err)
        this.error = 'Failed to load teacher details. Please try again later.'
      } finally {
        // Always stop loading spinner
        this.loading = false
      }
    },
    // Navigate to activity detail page
    goToActivityDetail(id) {
      this.$router.push(`/activities/${id}`)
    },
    // Navigate back to team listing page
    goBack() {
      this.$router.push('/team')
    },
    // Update page meta tags for SEO and social sharing
    updateMetaTags() {
      // Only set meta tags when we have teacher data loaded
      if (this.teacher && this.teacher.first_name) {
        // Set dynamic page title
        document.title = `${this.teacherFullName} - ${this.teacher.position_title || 'Team Member'} | tripleA`
        
        // Set or update meta description for SEO
        let metaDescription = document.querySelector('meta[name="description"]')
        if (!metaDescription) {
          metaDescription = document.createElement('meta')
          metaDescription.setAttribute('name', 'description')
          document.head.appendChild(metaDescription)
        }
        metaDescription.setAttribute('content', this.metaDescription)
        
        // Add Open Graph tags for social media sharing
        this.setMetaTag('og:title', `${this.teacherFullName} - ${this.teacher.position_title || 'Team Member'} | tripleA`)
        this.setMetaTag('og:description', this.metaDescription)
        this.setMetaTag('og:type', 'profile')
        this.setMetaTag('og:url', window.location.href)
        
        // Add teacher image for social sharing if available
        if (this.teacher.image_url) {
          this.setMetaTag('og:image', this.teacher.image_url)
        }
        
        // Add Twitter Card meta tags
        this.setMetaTag('twitter:card', 'summary')
        this.setMetaTag('twitter:title', `${this.teacherFullName} - ${this.teacher.position_title || 'Team Member'}`)
        this.setMetaTag('twitter:description', this.metaDescription)
        
        // Set canonical URL to prevent duplicate content issues
        let canonicalLink = document.querySelector('link[rel="canonical"]')
        if (!canonicalLink) {
          canonicalLink = document.createElement('link')
          canonicalLink.setAttribute('rel', 'canonical')
          document.head.appendChild(canonicalLink)
        }
        canonicalLink.setAttribute('href', window.location.href)
        
        // Add structured data for search engines
        this.addStructuredData()
      }
    },
    // Helper method to set meta tags
    setMetaTag(property, content, nameAttr = false) {
      // Look for existing meta tag
      let metaTag = document.querySelector(`meta[${nameAttr ? 'name' : 'property'}="${property}"]`)
      if (!metaTag) {
        // Create new meta tag if it doesn't exist
        metaTag = document.createElement('meta')
        metaTag.setAttribute(nameAttr ? 'name' : 'property', property)
        document.head.appendChild(metaTag)
      }
      // Set the content
      metaTag.setAttribute('content', content)
    },
    // Add structured data (JSON-LD) for better search engine understanding
    addStructuredData() {
      // Create structured data object following Schema.org Person format
      const structuredData = {
        '@context': 'https://schema.org',
        '@type': 'Person',
        'name': this.teacherFullName,
        'jobTitle': this.teacher.position_title || '',
        'email': this.teacher.email || '',
        'description': this.bioParagraphs.length ? this.bioParagraphs[0] : '',
        'url': window.location.href
      }
      
      // Add profile image if available
      if (this.teacher.image_url) {
        structuredData.image = this.teacher.image_url
      }
      
      // Add courses/activities taught if available
      if (this.teachingActivities.length > 0) {
        structuredData.teaches = this.teachingActivities.map(activity => ({
          '@type': 'Course',
          'name': activity.name,
          'description': activity.description || '',
          'url': `${window.location.origin}/activities/${activity.id}`
        }))
      }
      
      // Insert or update Schema.org JSON-LD script tag
      let scriptTag = document.querySelector('#teacher-schema')
      if (!scriptTag) {
        scriptTag = document.createElement('script')
        scriptTag.setAttribute('id', 'teacher-schema')
        scriptTag.setAttribute('type', 'application/ld+json')
        document.head.appendChild(scriptTag)
      }
      scriptTag.textContent = JSON.stringify(structuredData)
    }
  },
  // Navigation guard: called before entering this route
  beforeRouteEnter(to, from, next) {
    next(() => {
      // Set initial page title (will be updated once data loads)
      document.title = 'Teacher Profile | tripleA'
    })
  },
  // Navigation guard: called when route updates but component is reused
  beforeRouteUpdate(to, from, next) {
    // Set temporary title (will be updated once new data loads)
    document.title = 'Teacher Profile | tripleA'
    next()
  }
}
</script>

<style scoped>
/* Main container styling - full height layout with fixed header spacing */
.teacher-detail-container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: #f9f9f9;
  padding-top: 70px; /* Account for fixed header */
}

/* Content container - centered with max width */
.content-container {
  max-width: 1200px;
  width: 100%;
  margin: 0 auto;
  padding: 20px;
  flex: 1; /* Take remaining space */
}

/* Main page title styling */
.page-title {
  color: #b17d4a;
  font-size: 2.5rem;
  font-weight: 500;
  text-align: center;
  margin-bottom: 40px;
  margin-top: 10px;
}

/* Teacher profile card container */
.teacher-profile {
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  margin-bottom: 40px;
}

/* Teacher profile header layout */
.teacher-header {
  display: flex;
  gap: 30px;
  padding: 30px;
}

/* Teacher profile image container */
.teacher-image-container {
  width: 300px;
  height: 350px;
  flex-shrink: 0; /* Prevent image from shrinking */
  border-radius: 8px;
  overflow: hidden;
}

/* Teacher profile image styling */
.teacher-image {
  width: 100%;
  height: 100%;
  object-fit: cover; /* Maintain aspect ratio while filling container */
}

/* Teacher information section */
.teacher-info {
  flex: 1; /* Take remaining space */
}

/* Teacher name styling */
.teacher-name {
  color: #3c613e;
  font-size: 2rem;
  margin-bottom: 5px;
}

/* Teacher position/title styling */
.teacher-position {
  color: #666;
  font-size: 1.2rem;
  margin-bottom: 20px;
}

/* Teacher biography section */
.teacher-bio {
  margin-bottom: 25px;
  line-height: 1.6; /* Improve readability */
}

/* Biography paragraph spacing */
.teacher-bio p {
  margin-bottom: 15px;
}

/* Contact information styling */
.teacher-contact {
  margin-top: 20px;
  color: #333;
}

/* Email link styling */
.teacher-contact a {
  color: #4682b4;
  text-decoration: none;
}

/* Activities section spacing */
.activities-section {
  padding: 30px 0;
  margin-bottom: 20px;
}

/* Activities section title */
.activities-title {
  color: #3c613e;
  font-size: 1.5rem;
  margin-bottom: 25px;
}

/* Grid layout for activity cards */
.activities-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 20px;
}

/* Individual activity card styling */
.activity-card {
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease; /* Smooth hover animation */
  cursor: pointer;
  background-color: white;
}

/* Activity card hover effect */
.activity-card:hover {
  transform: translateY(-5px); /* Lift card on hover */
}

/* Activity card image container */
.activity-image-container {
  height: 160px;
  overflow: hidden;
  position: relative; /* For badge positioning */
}

/* Activity card image */
.activity-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* Activity type badge */
.activity-badge {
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

/* Responsibility badge variant */
.responsibility-badge {
  background-color: rgba(255, 255, 255, 0.9);
}

/* Activity card content area */
.activity-info {
  padding: 15px;
}

/* Activity title styling */
.activity-title {
  font-size: 1.1rem;
  margin-bottom: 5px;
  color: #333;
}

/* Activity type text */
.activity-type {
  font-size: 0.9rem;
  margin-bottom: 10px;
  color: #666;
}

/* See more button styling */
.see-more-btn {
  width: 100%;
  color: white !important;
  margin-top: 10px;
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
  /* Stack teacher header vertically on mobile */
  .teacher-header {
    flex-direction: column;
    align-items: center;
    gap: 20px;
  }
  
  /* Adjust image container for mobile */
  .teacher-image-container {
    width: 100%;
    max-width: 300px;
    height: auto;
    aspect-ratio: 3/4; /* Maintain proper ratio */
  }
  
  /* Center teacher info on mobile */
  .teacher-info {
    text-align: center;
  }
  
  /* Smaller teacher name on mobile */
  .teacher-name {
    font-size: 1.8rem;
  }
  
  /* Smaller activity cards on mobile */
  .activities-grid {
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  }
  
  /* Smaller page title on mobile */
  .page-title {
    font-size: 2rem;
  }
}
</style>