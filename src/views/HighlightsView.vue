<template>   
  <!-- Main page container with navigation and content -->
  <main 
    class="page-container" 
    role="main"
    :aria-busy="loading"
  >
    <!-- Top navigation bar -->
    <AppNavbar />
    
    <!-- Breadcrumb navigation showing current page path -->
    <nav aria-label="Breadcrumb navigation">
      <AppBreadcrumbs :custom-breadcrumbs="breadcrumbs" />
    </nav>
    
    <!-- Main content section -->
    <section class="content-container">
      <!-- Page Header Section -->
      <header>
        <!-- Main page title -->
        <h1 class="page-title">Our Highlighted Activities</h1>
        <!-- Descriptive subtitle explaining the purpose of highlighted activities -->
        <p class="page-subtitle">
          Our signature activities are at the heart of what we do. Carefully crafted experiences 
          that define who we are and support every level and lifestyle.
        </p>
      </header>

      <!-- Hero Image Section with overlay -->
      <div class="hero-image-container">
        <!-- Main hero image for visual impact -->
        <img 
          src="@/assets/meditation.png"
          alt="Meditation Silhouette" 
          class="hero-image"
          loading="lazy"
          decoding="async"
        />
        <!-- Dark overlay for better text readability if needed -->
        <div class="hero-overlay" aria-hidden="true"></div>
      </div>

      <!-- Section explaining why these activities are highlighted -->
      <div class="why-highlighted-container">
        <div class="why-column">
          <!-- Section title -->
          <h2>Why Have We Chosen to Highlight These?</h2>
          
          <!-- Container for the reasons -->
          <div class="why-reasons">
            <!-- First reason: Transformative Impact -->
            <div class="reason-item">
              <h3>Transformative Impact</h3>
              <p>
                Try our meaningful results, whether physical, mental, or emotional, leaving a lasting 
                impression on participants.
              </p>
            </div>
            
            <!-- Second reason: Unique Experience -->
            <div class="reason-item">
              <h3>Unique Experience</h3>
              <p>
                Each activity brings something special whether it's the instructor's approach, 
                the format, or the setting that sets it apart from regular offerings.
              </p>
            </div>
          </div>
        </div>
      </div>

      <!-- Main section displaying the highlighted activities -->
      <div class="highlighted-activities-container">
        <!-- Section title -->
        <h2>Here are our Highlighted Activities</h2>
        
        <!-- Loading state: Show spinner while fetching data -->
        <div 
          v-if="loading" 
          class="loading-container"
          role="status"
          aria-live="polite"
          aria-label="Loading highlighted activities"
        >
          <v-progress-circular 
            indeterminate 
            color="primary" 
            size="64"
            aria-hidden="true"
          />
        </div>
        
        <!-- Error state: Show error message and retry button -->
        <div 
          v-else-if="error" 
          class="error-container"
          role="alert"
          aria-live="assertive"
        >
          <p>{{ error }}</p>
          <v-btn @click="fetchHighlightedActivities">Try Again</v-btn>
        </div>
        
        <!-- Success state: Display activities in a grid layout -->
        <section 
          v-else 
          class="activities-grid" 
          aria-label="Activities list"
        >
          <!-- Loop through each highlighted activity and render as a card -->
          <ActivityCard
            v-for="activity in highlightedActivities"
            :key="activity.id"
            :activity="activity"
            @click="goToActivityDetail(activity.id)"
            @keydown.enter="goToActivityDetail(activity.id)"
            @keydown.space.prevent="goToActivityDetail(activity.id)"
            tabindex="0"
          />
        </section>
      </div>
    </section>
  </main>
  
  <!-- Footer component -->
  <AppFooter />
</template>

<script>
// Import necessary services and components
import { fetchData } from '@/services/api.js'
import AppNavbar from '@/components/AppNavbar.vue'
import AppFooter from '@/components/AppFooter.vue'
import AppBreadcrumbs from '@/components/AppBreadcrumbs.vue'
import ActivityCard from '@/components/Activities/ActivityCard.vue'

export default {
  name: 'HighlightsView',
  
  // Register all the components used in this view
  components: {
    AppNavbar,
    AppFooter,
    AppBreadcrumbs,
    ActivityCard
  },
  
  // Component's reactive data properties
  data() {
    return {
      // Array to store the fetched highlighted activities
      highlightedActivities: [],
      // Loading state to show/hide loading indicator
      loading: true,
      // Error state to store and display any error messages
      error: null,
      // Breadcrumb navigation structure for this page
      breadcrumbs: [
        { text: 'TRIPLE A', to: '/' },
        { text: 'HIGHLIGHTS', to: null }
      ]
    }
  },
  
  // SEO Meta information
  metaInfo() {
    return {
      title: 'Highlighted Activities | Triple A - Signature Wellness Experiences',
      titleTemplate: '%s',
      meta: [
        {
          name: 'description',
          content: 'Discover our signature highlighted activities - carefully crafted wellness experiences that support every level and lifestyle. Transformative physical, mental, and emotional programs.'
        },
        {
          name: 'keywords',
          content: 'highlighted activities, wellness programs, fitness classes, meditation, transformative experiences, signature activities'
        },
        {
          property: 'og:title',
          content: 'Highlighted Activities | Triple A - Signature Wellness Experiences'
        },
        {
          property: 'og:description',
          content: 'Discover our signature highlighted activities - carefully crafted wellness experiences that support every level and lifestyle.'
        },
        {
          property: 'og:type',
          content: 'website'
        },
        {
          property: 'og:url',
          content: `${window.location.origin}/highlights`
        },
        {
          property: 'og:image',
          content: `${window.location.origin}/assets/meditation.png`
        },
        {
          name: 'twitter:card',
          content: 'summary_large_image'
        },
        {
          name: 'twitter:title',
          content: 'Highlighted Activities | Triple A'
        },
        {
          name: 'twitter:description',
          content: 'Discover our signature highlighted activities - transformative wellness experiences for every level.'
        },
        {
          name: 'robots',
          content: 'index, follow'
        }
      ],
      link: [
        {
          rel: 'canonical',
          href: `${window.location.origin}/highlights`
        }
      ]
    }
  },
  
  // Lifecycle hook: Called when component instance is created
  created() {
    // Fetch highlighted activities data when component is created
    this.fetchHighlightedActivities()
  },
  
  // Component methods
  methods: {
    /**
     * Fetches highlighted activities from the API
     * Handles loading states and error handling
     */
    async fetchHighlightedActivities() {
      // Set loading state to true
      this.loading = true
      // Clear any previous errors
      this.error = null
      
      try {
        // Fetch highlighted activities from API
        const activities = await fetchData('activities/highlighted/')
        
        // Sort activities alphabetically by title (case-insensitive)
        this.highlightedActivities = activities.sort((a, b) =>
          a.title.toLowerCase().localeCompare(b.title.toLowerCase())
        );
        
        // Add structured data for SEO after activities are loaded
        this.$nextTick(() => {
          this.addStructuredData();
        });
      } catch (err) {
        // Set error message if API call fails
        this.error = 'Failed to load activities. Please try again later.'
        console.error('Error fetching highlighted activities:', err)
      } finally {
        // Always set loading to false when done (success or error)
        this.loading = false
      }
    },
    
    /**
     * Navigate to individual activity detail page
     * @param {string|number} id - The activity ID to navigate to
     */
    goToActivityDetail(id) {
      this.$router.push(`/activities/${id}`)
    },
    
    /**
     * Add structured data (JSON-LD) for SEO purposes
     * Removes any existing schema and adds new one
     */
    addStructuredData() {
      // Remove any existing schema script to avoid duplicates
      const existingScript = document.querySelector('#activities-schema');
      if (existingScript) {
        existingScript.remove();
      }
      
      // Create new structured data script
      const script = document.createElement('script');
      script.id = 'activities-schema';
      script.type = 'application/ld+json';
      
      const structuredData = {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        "name": "Highlighted Activities",
        "description": "Our signature activities are at the heart of what we do. Carefully crafted experiences that define who we are and support every level and lifestyle.",
        "url": `${window.location.origin}/highlights`,
        "mainEntity": {
          "@type": "ItemList",
          "name": "Highlighted Activities",
          "description": "Collection of signature wellness and fitness activities",
          "numberOfItems": this.highlightedActivities.length,
          "itemListElement": this.highlightedActivities.map((activity, index) => ({
            "@type": "ListItem",
            "position": index + 1,
            "item": {
              "@type": "Event",
              "name": activity.title,
              "description": activity.description,
              "url": `${window.location.origin}/activities/${activity.id}`,
              "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
              "eventStatus": "https://schema.org/EventScheduled"
            }
          }))
        },
        "breadcrumb": {
          "@type": "BreadcrumbList",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": window.location.origin
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "Highlights",
              "item": `${window.location.origin}/highlights`
            }
          ]
        },
        "publisher": {
          "@type": "Organization",
          "name": "Triple A",
          "url": window.location.origin
        }
      };
      
      script.textContent = JSON.stringify(structuredData);
      document.head.appendChild(script);
    }
  },
  
  // Lifecycle hook: Called when component is mounted to DOM
  mounted() {
    // Add structured data for SEO when component is mounted
    this.addStructuredData();
  },
  
  // Navigation guard: Called before entering this route
  beforeRouteEnter(to, from, next) {
    next(() => {
      // Set the page title when entering this route
      document.title = 'Highlighted Activities | Triple A - Signature Wellness Experiences';
      
      // Update meta description
      const metaDescription = document.querySelector('meta[name="description"]');
      if (metaDescription) {
        metaDescription.setAttribute('content', 'Discover our signature highlighted activities - carefully crafted wellness experiences that support every level and lifestyle.');
      }
    });
  },
  
  // Navigation guard: Called when route is updated (same component, different params)
  beforeRouteUpdate(to, from, next) {
    // Update page title when route is updated
    document.title = 'Highlighted Activities | Triple A - Signature Wellness Experiences';
    next();
  },
  
  // Cleanup when component is destroyed
  beforeUnmount() {
    // Remove structured data script when component is destroyed
    const existingScript = document.querySelector('#activities-schema');
    if (existingScript) {
      existingScript.remove();
    }
  }
}
</script>


<style scoped>
/* Main container for the entire page */
.page-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  padding-top: 70px; /* Account for fixed navigation */
}

/* Page header styling */
header {
  padding: 40px 20px;
  margin-bottom: 10px;
  margin-top: 50px;
  text-align: center;
}

/* Main page title styling */
.page-title {
  color: #b17d4a;
  font-size: 2.5rem;
  font-weight: 500;
  text-align: center;
  margin-bottom: 15px;
  margin-top: 20px;
  text-shadow: 0 4px 4px rgba(0, 0, 0, 0.25); /* Add depth with shadow */
}

/* Page subtitle/description styling */
.page-subtitle {
  text-align: center;
  font-size: 1.2rem;
  color: #285D2E;
  max-width: 800px;
  margin: 0 auto 30px;
  line-height: 1.6;
}

/* Hero image container with fixed height */
.hero-image-container {
  position: relative;
  height: 500px;
  margin-bottom: 40px;
}

/* Hero image styling to cover container */
.hero-image {
  width: 100%;
  height: 100%;
  object-fit: cover; /* Maintain aspect ratio while covering container */
}

/* Dark overlay on hero image for better contrast */
.hero-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5); /* Semi-transparent black overlay */
}

/* Container for the "why highlighted" section */
.why-highlighted-container {
  padding: 40px 20px;
  margin-bottom: 40px;
}

/* Section heading styling */
.why-column h2 {
  text-align: center;
  margin-bottom: 30px;
  color: #285D2E;
  font-size: 2rem;
}

/* Flexbox container for reasons */
.why-reasons {
  display: flex;
  justify-content: space-between;
  gap: 30px; /* Space between reason items */
}

/* Individual reason item styling */
.reason-item {
  flex: 1; /* Equal width for all reason items */
  text-align: center;
}

/* Reason item heading */
.reason-item h3 {
  margin-bottom: 20px;
  line-height: 1.6;
  color: #283618;
}

/* Reason item description */
.reason-item p {
  margin-bottom: 20px;
  line-height: 1.6;
  color: #283618;
}

/* Highlighted activities section heading */
.highlighted-activities-container h2 {
  text-align: center;
  margin-bottom: 30px;
  color: #285D2E;
  font-size: 2rem;
}

/* Grid layout for activity cards */
.activities-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr); /* 4 columns on desktop */
  gap: 20px; /* Space between grid items */
}

/* Styling for loading and error states */
.loading-container,
.error-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 300px; /* Minimum height to prevent layout shift */
}

/* Tablet breakpoint - 2 columns */
@media (max-width: 1200px) {
  .activities-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

/* Mobile breakpoint - responsive adjustments */
@media (max-width: 768px) {
  /* Reduce hero image height on mobile */
  .hero-image-container {
    height: 300px;
  }

  /* Stack reasons vertically on mobile */
  .why-reasons {
    flex-direction: column;
  }

  /* Single column layout for activities on mobile */
  .activities-grid {
    grid-template-columns: 1fr;
  }
}

</style>