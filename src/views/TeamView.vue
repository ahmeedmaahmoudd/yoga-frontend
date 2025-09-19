<template>
  <!-- Main container for the team page -->
  <div class="team-page-container">
    <!-- Header section with navigation -->
    <header>
      <AppNavbar />
    </header>

    <!-- Main content area -->
    <main class="content-container">
      <!-- Breadcrumb navigation for user orientation -->
      <AppBreadcrumbs :customBreadcrumbs="teamBreadcrumbs" />
      
      <!-- Page title -->
      <h1 class="page-title">Our Team</h1>
      
      <!-- Team description paragraph -->
      <p class="team-description">
        Meet our dedicated instructors. They are here to guide you on your journey to balance, strength, and inner peace.
      </p>
      
      <!-- Loading state section -->
      <section v-if="loading" class="loading-container" aria-label="Loading content">
        <v-progress-circular indeterminate color="#b17d4a" size="64"></v-progress-circular>
      </section>
      
      <!-- Error state section -->
      <section v-else-if="error" class="error-container" aria-label="Error message">
        <p>{{ error }}</p>
        <v-btn color="#3c613e" @click="fetchTeachers">Refresh Team List</v-btn>
      </section>
      
      <!-- Team grid section - displays when data is loaded successfully -->
      <section v-else class="team-grid" aria-label="Our instructors">
        <!-- Loop through teachers and render TeacherCard for each -->
        <TeacherCard 
          v-for="teacher in teachers" 
          :key="teacher.id" 
          :teacher="teacher"
          @click="goToTeacherDetail(teacher.id)"
        />
      </section>
    </main>
    
    <!-- Footer section -->
    <footer>
      <AppFooter />
    </footer>
  </div>
</template>

<script>
// Import required components and services
import AppNavbar from '@/components/AppNavbar.vue'
import AppFooter from '@/components/AppFooter.vue'
import TeacherCard from '@/components/Team/TeacherCard.vue'
import AppBreadcrumbs from '@/components/AppBreadcrumbs.vue' // Import the breadcrumbs component
import { fetchData } from '@/services/api.js'

export default {
  name: 'TeamView',
  
  // Register all components used in this view
  components: {
    AppNavbar,
    AppFooter,
    TeacherCard,
    AppBreadcrumbs // Register the component
  },
  
  // Component data properties
  data() {
    return {
      teachers: [], // Array to store teacher data
      loading: true, // Loading state flag
      error: null, // Error message storage
      // Define custom breadcrumbs for the team page
      teamBreadcrumbs: [
        { text: 'TRIPLE A', to: '/' }, // Home link
        { text: 'TEAM', to: null } // Current page, no link
      ]
    }
  },
  
  // Lifecycle hook - called when component instance is created
  created() {
    this.fetchTeachers()
  },
  
  // Lifecycle hook - called when component is mounted to DOM
  mounted() {
    this.updateMetaTags()
  },
  
  // Lifecycle hook - called after component updates
  updated() {
    this.updateMetaTags()
  },
  
  // Component methods
  methods: {
    /**
     * Fetch teachers data from API
     * Handles loading state and error handling
     */
    async fetchTeachers() {
      this.loading = true
      this.error = null
      
      try {
        // Fetch data from API
        const data = await fetchData('teachers')
        this.teachers = data
        this.updateMetaTags() // Update meta info after teachers are loaded
      } catch (err) {
        // Handle errors
        console.error('Error fetching teachers:', err)
        this.error = 'Failed to load teachers. Please try again later.'
      } finally {
        // Always set loading to false when done
        this.loading = false
      }
    },
    
    /**
     * Navigate to individual teacher detail page
     * @param {string|number} id - Teacher ID
     */
    goToTeacherDetail(id) {
      this.$router.push(`/team/${id}`)
    },
    
    /**
     * Update page meta tags for SEO optimization
     * Sets title, description, Open Graph, Twitter Card, and structured data
     */
    updateMetaTags() {
      // Set page title
      document.title = 'Meet Our Instructors & Wellness Experts | tripleA Team'
      
      // Set meta description - find existing or create new
      let metaDescription = document.querySelector('meta[name="description"]')
      if (!metaDescription) {
        metaDescription = document.createElement('meta')
        metaDescription.setAttribute('name', 'description')
        document.head.appendChild(metaDescription)
      }
      
      // Create a dynamic description that includes the number of teachers (if available)
      let description = 'Meet our dedicated wellness instructors at tripleA. Our expert team offers guidance on your journey to balance, strength, and inner peace through personalized classes and sessions.'
      if (this.teachers && this.teachers.length) {
        // Extract unique position titles for more dynamic description
        const expertiseList = [...new Set(this.teachers.filter(t => t.position_title).map(t => t.position_title))].slice(0, 3)
        if (expertiseList.length) {
          description = `Meet our ${this.teachers.length} wellness experts at tripleA, including ${expertiseList.join(', ')}. Our team guides your journey to balance, strength, and inner peace through personalized instruction.`
        }
      }
      
      // Ensure description is between 150-160 characters for SEO
      if (description.length > 160) {
        description = description.substring(0, 157) + '...'
      }
      
      metaDescription.setAttribute('content', description)
      
      // Set Open Graph tags for social media sharing
      this.setMetaTag('og:title', 'Meet Our Wellness Team | tripleA')
      this.setMetaTag('og:description', description)
      this.setMetaTag('og:type', 'website')
      this.setMetaTag('og:url', window.location.href)
      
      // Set Twitter Card meta tags
      this.setMetaTag('twitter:card', 'summary', true)
      this.setMetaTag('twitter:title', 'Meet Our Wellness Team | tripleA', true)
      this.setMetaTag('twitter:description', description, true)
      
      // Set canonical URL to prevent duplicate content issues
      let canonicalLink = document.querySelector('link[rel="canonical"]')
      if (!canonicalLink) {
        canonicalLink = document.createElement('link')
        canonicalLink.setAttribute('rel', 'canonical')
        document.head.appendChild(canonicalLink)
      }
      canonicalLink.setAttribute('href', window.location.href)
      
      // Add structured data for better search engine understanding
      this.addStructuredData()
    },
    
    /**
     * Helper method to set meta tags
     * @param {string} property - Meta tag property/name
     * @param {string} content - Meta tag content
     * @param {boolean} nameAttr - Whether to use 'name' instead of 'property' attribute
     */
    setMetaTag(property, content, nameAttr = false) {
      let metaTag = document.querySelector(`meta[${nameAttr ? 'name' : 'property'}="${property}"]`)
      if (!metaTag) {
        // Create new meta tag if it doesn't exist
        metaTag = document.createElement('meta')
        metaTag.setAttribute(nameAttr ? 'name' : 'property', property)
        document.head.appendChild(metaTag)
      }
      metaTag.setAttribute('content', content)
    },
    
    /**
     * Add JSON-LD structured data for search engines
     * Creates organization schema with employee information
     */
    addStructuredData() {
      // Only add structured data if we have teachers
      if (!this.teachers || !this.teachers.length) return
      
      // Create Organization structured data schema
      const orgData = {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        'name': 'tripleA',
        'url': window.location.origin,
        'description': 'Provider of wellness and fitness classes focused on balance, strength, and inner peace.'
      }
      
      // Add employees/team members if available
      if (this.teachers.length) {
        orgData.employee = this.teachers.map(teacher => ({
          '@type': 'Person',
          'name': `${teacher.first_name} ${teacher.last_name || ''}`.trim(),
          'jobTitle': teacher.position_title || 'Instructor',
          'url': `${window.location.origin}/team/${teacher.id}`
        }))
      }
      
      // Add Schema.org JSON-LD script to document head
      let scriptTag = document.querySelector('#team-schema')
      if (!scriptTag) {
        scriptTag = document.createElement('script')
        scriptTag.setAttribute('id', 'team-schema')
        scriptTag.setAttribute('type', 'application/ld+json')
        document.head.appendChild(scriptTag)
      }
      scriptTag.textContent = JSON.stringify(orgData)
    }
  },
  
  // Vue Router navigation guard - called before entering route
  beforeRouteEnter(to, from, next) {
    next(() => {
      // Set page title when entering route
      document.title = 'Meet Our Instructors & Wellness Experts | tripleA Team'
    })
  },
  
  // Vue Router navigation guard - called when route is updated
  beforeRouteUpdate(to, from, next) {
    // Set page title when route updates
    document.title = 'Meet Our Instructors & Wellness Experts | tripleA Team'
    next()
  }
}
</script>

<style scoped>
/* Main container styling - full height flex layout */
.team-page-container {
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
  color: #b17d4a; /* Brand color */
  font-size: 2.5rem;
  font-weight: 500;
  text-align: center;
  margin-bottom: 20px;
  margin-top: 10px;
  text-shadow: 0 4px 4px rgba(0, 0, 0, 0.25); /* Subtle shadow */
}

/* Team description paragraph styling */
.team-description {
  text-align: center;
  color: #285D2E; /* Brand green color */
  font-size: 1.2rem;
  max-width: 800px;
  margin: 0 auto 40px;
  line-height: 1.6; /* Better readability */
}

/* Grid layout for teacher cards */
.team-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr); /* 3 equal columns */
  gap: 30px;
  margin-bottom: 60px;
}

/* Loading and error state containers */
.loading-container, .error-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 300px;
  gap: 20px;
}

/* Responsive design for smaller screens */
@media (max-width: 768px) {
  /* Responsive grid - adjust columns based on available space */
  .team-grid {
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
    gap: 20px;
  }

  /* Smaller title on mobile */
  .page-title {
    font-size: 2rem;
  }

  /* Smaller description text on mobile */
  .team-description {
    font-size: 1.1rem;
  }
}
</style>