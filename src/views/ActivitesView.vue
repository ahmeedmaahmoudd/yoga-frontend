<!-- File: views/ActivitiesView.vue -->
<!-- 
  ActivitiesView Component
  Main page component for displaying and filtering wellness center activities/classes
  Features: filtering by activity type, responsive grid layout, SEO optimization, structured data
-->
<template>
  <!-- Main container with navigation and content -->
  <main class="activities-container">
    <!-- Top navigation bar -->
    <AppNavbar />
    
    <!-- Breadcrumb navigation for user orientation -->
    <AppBreadcrumbs />
    
    <!-- Main content section -->
    <section class="content-container">
      <!-- Page header with title and description -->
      <header>
        <h1 class="page-title">Our Activities</h1>
        <p class="page-subtitle">
          Explore a variety of classes and experiences designed to nurture your body,
          calm your mind, and elevate your spirit.
        </p>
      </header>
      
      <!-- Filter navigation for activity types -->
      <nav class="filters-container" aria-label="Activity filters">
        <div class="filter-label">Filter By Type:</div>
        <div class="filter-chips">
          <!-- Dynamic filter chips for each activity type -->
          <v-chip
            v-for="(type, index) in availableTypes"
            :key="index"
            :class="{ 'selected-chip': selectedType === type }"
            @click="filterByType(type)"
            class="filter-chip"
            role="button"
            :aria-pressed="selectedType === type"
          >
            {{ type }}
          </v-chip>
          <!-- Reset filter button -->
          <v-btn icon small class="reset-filter" @click="resetFilters" aria-label="Clear all filters">
            <v-icon>mdi-filter-remove</v-icon>
          </v-btn>
        </div>
      </nav>
      
      <!-- Loading state indicator -->
      <div v-if="loading" class="loading-container" aria-live="polite">
        <v-progress-circular indeterminate color="#b17d4a" size="64" aria-label="Loading activities" />
      </div>
      
      <!-- Error state with retry option -->
      <div v-else-if="error" class="error-container" aria-live="assertive">
        <p>{{ error }}</p>
        <v-btn color="#3c613e" @click="fetchActivities">Try Again</v-btn>
      </div>
      
      <!-- Activities grid display -->
      <section v-else class="activities-grid" aria-label="Activities list">
        <!-- Individual activity cards -->
        <ActivityCard
          v-for="activity in filteredActivities"
          :key="activity.id"
          :activity="activity"
          @click="goToActivityDetail(activity.id)"
        />
      </section>
      
      <!-- No results state when filters return empty -->
      <div
        v-if="!loading && !error && filteredActivities.length === 0"
        class="no-results"
        aria-live="polite"
      >
        <p>No activities found for the selected filter.</p>
        <v-btn text color="#3c613e" @click="resetFilters">Clear filters</v-btn>
      </div>
    </section>
    
    <!-- Footer component -->
    <AppFooter />
  </main>
</template>

<script>
/* eslint-disable */

// Import required components
import AppNavbar from '@/components/AppNavbar.vue'
import AppFooter from '@/components/AppFooter.vue'
import AppBreadcrumbs from '@/components/AppBreadcrumbs.vue'
import ActivityCard from '@/components/Activities/ActivityCard.vue'
// Import API service for data fetching
import { fetchData } from '@/services/api.js'

export default {
  name: 'ActivitiesView',
  
  // Register child components
  components: {
    AppNavbar,
    AppFooter,
    AppBreadcrumbs,
    ActivityCard
  },
  
  // Component reactive data
  data() {
    return {
      activities: [],        // Array to store all activities from API
      loading: true,         // Loading state flag
      error: null,          // Error message storage
      selectedType: null    // Currently selected activity type filter
    }
  },
  
  // Computed properties for reactive data processing
  computed: {
    /**
     * Extract unique activity types from loaded activities
     * Returns sorted array of available filter options
     */
    availableTypes() {
      return [...new Set(
        this.activities
          .map(a => a.activity_type)
          .filter(Boolean)  // Remove any null/undefined types
      )].sort((a, b) => a.toLowerCase().localeCompare(b.toLowerCase()));
    },
    
    /**
     * Filter activities based on selected type
     * Returns all activities if no filter selected
     */
    filteredActivities() {
      return this.selectedType
        ? this.activities.filter(a => a.activity_type === this.selectedType)
        : this.activities
    },
    
    /**
     * Dynamic page title for SEO
     * Changes based on selected filter
     */
    pageTitle() {
      return this.selectedType 
        ? `${this.selectedType} Classes & Activities | tripleA Wellness Center`
        : 'Classes & Activities | Yoga, Meditation & Wellness | tripleA'
    },
    
    /**
     * Dynamic meta description for SEO
     * Adapts content based on filter selection
     */
    metaDescription() {
      return this.selectedType
        ? `Discover our ${this.selectedType} classes and activities at tripleA Wellness Center. Expert instruction in a peaceful environment to nurture body, mind and spirit.`
        : 'Explore yoga, meditation, wellness classes and activities at tripleA. Join our community-focused sessions designed to promote holistic wellbeing and inner peace.'
    }
  },
  
  // Lifecycle hook - runs when component is created
  created() {
    this.fetchActivities()    // Load activities data
    this.updateBreadcrumbs()  // Set initial breadcrumb navigation
  },
  
  // Component methods
  methods: {
    /**
     * Fetch activities data from API
     * Handles loading states and error handling
     */
    async fetchActivities() {
      this.loading = true
      this.error = null
      
      try {
        // Fetch activities from API service
        this.activities = await fetchData('activities')
        
        // Sort activities alphabetically by title
        this.activities = this.activities.sort((a, b) =>
          a.title.toLowerCase().localeCompare(b.title.toLowerCase())
        );
        
        // Add structured data for SEO after activities load
        this.$nextTick(() => {
          this.addStructuredData();
        });
        
      } catch (err) {
        // Set user-friendly error message
        this.error = 'Failed to load activities. Please try again later.'
      } finally {
        // Always reset loading state
        this.loading = false
      }
    },
    
    /**
     * Navigate to individual activity detail page
     * @param {string|number} id - Activity ID for routing
     */
    goToActivityDetail(id) {
      this.$router.push(`/activities/${id}`)
    },
    
    /**
     * Handle activity type filter selection
     * Toggle filter on/off if same type clicked
     * @param {string} type - Activity type to filter by
     */
    filterByType(type) {
      // Toggle filter: clear if same type selected, otherwise set new filter
      this.selectedType = this.selectedType === type ? null : type
      
      // Update breadcrumbs to reflect filter state
      this.updateBreadcrumbs()
    },
    
    /**
     * Clear all active filters
     * Reset view to show all activities
     */
    resetFilters() {
      this.selectedType = null
      
      // Update breadcrumbs after clearing filters
      this.updateBreadcrumbs()
    },
    
    /**
     * Update breadcrumb navigation based on current filter state
     * Dynamically modifies route meta for breadcrumb component
     */
    updateBreadcrumbs() {
      if (this.selectedType) {
        // Show filtered breadcrumb path
        this.$route.meta.breadcrumbs = [
          { text: 'TRIPLE A', to: '/' },
          { text: 'CLASSES', to: '/activities' },
          { text: this.selectedType.toUpperCase(), to: null }
        ]
      } else {
        // Show base activities breadcrumb
        this.$route.meta.breadcrumbs = [
          { text: 'TRIPLE A', to: '/' },
          { text: 'CLASSES', to: null }
        ]
      }
    },
    
    /**
     * Add structured data (JSON-LD) for SEO
     * Creates schema.org markup for search engines
     */
    addStructuredData() {
      // Remove any existing schema to avoid duplicates
      const existingScript = document.querySelector('#activities-schema');
      if (existingScript) {
        existingScript.remove();
      }

      // Limit activities for schema to prevent oversized markup
      const activitiesToShow = this.filteredActivities.slice(0, 10);
      
      if (activitiesToShow.length > 0) {
        // Create ItemList schema with Course items
        const schema = {
          "@context": "https://schema.org",
          "@type": "ItemList",
          "itemListElement": activitiesToShow.map((activity, index) => ({
            "@type": "ListItem",
            "position": index + 1,
            "item": {
              "@type": "Course",
              "name": activity.title,
              "description": activity.description || `${activity.title} at tripleA Wellness Center`,
              "provider": {
                "@type": "Organization",
                "name": "tripleA Wellness Center",
                "sameAs": window.location.origin
              }
            }
          }))
        };

        // Create and append JSON-LD script to document head
        const script = document.createElement('script');
        script.id = 'activities-schema';
        script.type = 'application/ld+json';
        script.textContent = JSON.stringify(schema);
        document.head.appendChild(script);
      }
    }
  },
  
  /**
   * Vue-meta configuration for SEO
   * Dynamic meta tags based on component state
   */
  metaInfo() {
    return {
      title: this.pageTitle,
      meta: [
        // Basic meta tags
        { name: 'description', content: this.metaDescription },
        
        // Open Graph meta tags for social sharing
        { property: 'og:title', content: this.pageTitle },
        { property: 'og:description', content: this.metaDescription },
        { property: 'og:type', content: 'website' },
        
        // Twitter Card meta tags
        { name: 'twitter:title', content: this.pageTitle },
        { name: 'twitter:description', content: this.metaDescription }
      ],
      link: [
        // Canonical URL for SEO
        { rel: 'canonical', href: `${window.location.origin}/activities` }
      ]
    }
  },
  
  // Lifecycle hook - runs after component is mounted to DOM
  mounted() {
    // Add initial structured data for SEO
    this.addStructuredData();
  },
  
  // Watchers for reactive updates
  watch: {
    /**
     * Watch for changes in selected filter type
     * Update SEO data and breadcrumbs when filter changes
     */
    selectedType() {
      // Update structured data to reflect filtered results
      this.addStructuredData();
      
      // Backup breadcrumb update (in case method isn't called elsewhere)
      this.updateBreadcrumbs();
    }
  }
}
</script>

<!-- Scoped styles for filter components -->
<style scoped>
/* Filter-specific styling (optional if not already present) */
.filters-container {
  margin-bottom: 1rem;
}

/* Selected filter chip styling */
.filter-chip.selected-chip {
  background-color: #3c613e;
  color: white;
}

/* State container styling */
.loading-container,
.error-container,
.no-results {
  text-align: center;
  margin-top: 2rem;
}
</style>

<!-- Main component styles -->
<style scoped>
/* Main container layout */
.activities-container {
  min-height: 100vh;          /* Full viewport height */
  display: flex;
  flex-direction: column;
  background-color: #f9f9f9;  /* Light gray background */
  padding-top: 70px;          /* Account for fixed navbar */
}

/* Content wrapper with max width and centering */
.content-container {
  max-width: 1200px;
  width: 100%;
  margin: 0 auto;
  padding: 20px;
  flex: 1;                    /* Grow to fill available space */
}

/* Main page title styling */
.page-title {
  color: #b17d4a;             /* Brand brown color */
  font-size: 2.5rem;
  font-weight: 500;
  text-align: center;
  margin-bottom: 15px;
  margin-top: 10px;
  text-shadow: 0 4px 4px rgba(0, 0, 0, 0.25); /* Subtle shadow */
}

/* Subtitle/description styling */
.page-subtitle {
  text-align: center;
  font-size: 1.2rem;
  color: #3c613e;             /* Brand green color */
  max-width: 800px;
  margin: 0 auto 30px;
  line-height: 1.6;           /* Improved readability */
}

/* Filter section layout */
.filters-container {
  display: flex;
  align-items: center;
  margin-bottom: 30px;
  flex-wrap: wrap;            /* Responsive wrapping */
  gap: 10px;
}

/* Filter label styling */
.filter-label {
  font-weight: 500;
  margin-right: 15px;
  color: #333;
}

/* Filter chips container */
.filter-chips {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;            /* Responsive wrapping */
  align-items: center;
}

/* Individual filter chip styling */
.filter-chip {
  cursor: pointer;
  background-color: #f0f0f0 !important; /* Light gray default */
  color: #333 !important;
  transition: all 0.3s ease;  /* Smooth hover transitions */
}

/* Selected filter chip styling */
.selected-chip {
  background-color: #3c613e !important; /* Brand green when active */
  color: white !important;
}

/* Reset filter button styling */
.reset-filter {
  margin-left: 10px;
  background-color: #a0a0a0 !important; /* Gray color */
  color: white;               /* White icon color */
  border-radius: 50%;         /* Circular button */
}

/* Activities grid layout */
.activities-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); /* Responsive grid */
  gap: 20px;
  margin-bottom: 40px;
}

/* Individual activity card styling */
.activity-card {
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.1); /* Subtle shadow */
  transition: transform 0.3s ease;            /* Hover animation */
  cursor: pointer;
  background-color: white;
}

/* Activity card hover effect */
.activity-card:hover {
  transform: translateY(-5px); /* Lift effect on hover */
}

/* Activity image container */
.activity-image-container {
  height: 180px;
  overflow: hidden;
  position: relative;
}

/* Activity image styling */
.activity-image {
  width: 100%;
  height: 100%;
  object-fit: cover;          /* Maintain aspect ratio */
}

/* Activity type badge */
.activity-badge {
  position: absolute;
  top: 10px;
  left: 10px;
  width: 30px;
  height: 30px;
  background-color: rgba(255, 255, 255, 0.8); /* Semi-transparent white */
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* Activity information section */
.activity-info {
  padding: 15px;
  display: flex;
  flex-direction: column;
  color: #283618;             /* Dark green text */
}

/* Activity title styling */
.activity-title {
  font-size: 1.2rem;
  margin-bottom: 8px;
  color: #333;
  text-align: center;
  color: #283618;             /* Dark green override */
}

/* Activity type label styling */
.activity-type {
  font-size: 0.9rem;
  margin-bottom: 12px;
  color: #666;
  text-align: center;
  color: #283618;             /* Dark green override */
}

/* Activity location styling */
.activity-location {
  font-size: 0.9rem;
  margin-bottom: 12px;
  color: #3c613e;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 3px;                   /* Space between icon and text */
  color: #283618;             /* Dark green override */
}

/* See more button styling */
.see-more-btn {
  width: 100%;
  color: white !important;
  margin-top: auto;           /* Push to bottom of card */
}

/* State containers (loading, error, no results) */
.loading-container,
.error-container,
.no-results {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 300px;          /* Adequate space for state messages */
  gap: 20px;
  text-align: center;
}

/* Responsive design for mobile devices */
@media (max-width: 768px) {
  /* Smaller grid items on mobile */
  .activities-grid {
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  }
  
  /* Smaller title on mobile */
  .page-title {
    font-size: 2rem;
  }
  
  /* Smaller subtitle on mobile */
  .page-subtitle {
    font-size: 1rem;
  }
  
  /* Stack filter label on mobile */
  .filter-label {
    width: 100%;
    margin-bottom: 10px;
  }
}
</style>