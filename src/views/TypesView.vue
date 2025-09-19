<!-- Updated TypesView.vue with breadcrumbs -->
<template>
  <div class="types-page">
    <!-- Page Header Section with navigation and breadcrumbs -->
    <header>
      <!-- Main navigation bar component -->
      <AppNavbar />
      <!-- Breadcrumb navigation for user orientation -->
      <AppBreadcrumbs />
    </header>
    
    <main>
      <!-- Hero section with page title and description -->
      <section class="header-section py-8">
        <header>
        <!-- Main page title -->
        <h1 class="page-title">Our Types</h1>
        <!-- Descriptive subtitle explaining the purpose of highlighted activities -->
        <p class="page-subtitle">
          Explore a variety of offerings designed to support your body, mind, and 
            personal growth at every stage of your wellness journey.
        </p>
      </header>

        
      </section>
      
      <!-- Main content section displaying activity types in a grid layout -->
      <section class="types-grid py-8" aria-label="Activity types listing">
        <v-container>
          <!-- Loading state: Show spinner while fetching data -->
          <v-row v-if="loading">
            <v-col cols="12" class="text-center">
              <v-progress-circular
                indeterminate
                color="#3C673F"
                size="64"
                aria-label="Loading activity types"
              ></v-progress-circular>
            </v-col>
          </v-row>
          
          <!-- Error state: Show error message and retry button -->
          <v-row v-else-if="error">
            <v-col cols="12" class="text-center">
              <p class="text-h6 error--text">{{ error }}</p>
              <!-- Button to retry fetching activity types -->
              <v-btn color="primary" @click="fetchActivityTypes">Refresh Activity Types</v-btn>
            </v-col>
          </v-row>
          
          <!-- Success state: Display activity types in responsive grid -->
          <v-row v-else>
            <!-- Loop through each activity type and render a card -->
            <v-col 
              v-for="activityType in activityTypes" 
              :key="activityType.id" 
              cols="12" 
              md="6" 
              class="mb-8"
            >
              <!-- Semantic article wrapper for each activity type -->
              <article>
                <!-- Activity type card component with data passed as prop -->
                <ActivityTypeCard 
                  :activityType="activityType"
                />
              </article>
            </v-col>
          </v-row>
        </v-container>
      </section>
    </main>
    
    <!-- Page footer -->
    <footer>
      <AppFooter/>
    </footer>
  </div>
</template>

<script>
// Import required components
import ActivityTypeCard from '../components/ActivityTypes/ActivityTypeCard.vue';
import AppNavbar from '@/components/AppNavbar.vue'
import AppFooter from '@/components/AppFooter.vue'
import AppBreadcrumbs from '@/components/AppBreadcrumbs.vue'
// Import API service for fetching activity types
import { getActivityTypes } from '@/services/api';

export default {
  name: 'TypesView',
  // Register all components used in this view
  components: {
    ActivityTypeCard,
    AppNavbar,
    AppFooter,
    AppBreadcrumbs
  },
  
  // Component's reactive data properties
  data() {
    return {
      // Array to store fetched activity types
      activityTypes: [],
      // Boolean to track loading state during API calls
      loading: true,
      // String to store error messages, null when no error
      error: null,
      // Email input value for newsletter subscription
      email: '',
      // Boolean to track newsletter subscription loading state
      subscribing: false,
      // Validation rules for email input field
      emailRules: [
        v => !!v || 'Email is required',
        v => /.+@.+\..+/.test(v) || 'Email must be valid'
      ],
      // Snackbar configuration object for user notifications
      snackbar: {
        show: false,
        text: '',
        color: 'success'
      }
    };
  },
  
  // Lifecycle hook: called after component instance is created
  created() {
    // Fetch activity types data when component is created
    this.fetchActivityTypes();
  },
  
  // Lifecycle hook: called after component is mounted to DOM
  mounted() {
    // Update SEO meta tags after component is mounted
    this.updateMetaTags();
  },
  
  // Lifecycle hook: called after component data changes and DOM is re-rendered
  updated() {
    // Update meta tags if activity types have been loaded and loading is complete
    if (this.activityTypes.length > 0 && !this.loading) {
      this.updateMetaTags();
    }
  },
  
  // Component methods
  methods: {
    /**
     * Fetches activity types from API and handles loading/error states
     */
    async fetchActivityTypes() {
      // Set loading state to true and clear any previous errors
      this.loading = true;
      this.error = null;
      
      try {
        // Make API call to get activity types
        const response = await getActivityTypes();
        // Sort activity types alphabetically by typename
        this.activityTypes = response.sort((a, b) => {
          const nameA = a.typename?.toLowerCase() || '';
          const nameB = b.typename?.toLowerCase() || '';
          return nameA.localeCompare(nameB);
        });
        
        // Update SEO meta tags after successful data fetch
        this.updateMetaTags();
      } catch (err) {
        // Log error to console for debugging
        console.error('Error fetching activity types:', err);
        // Set user-friendly error message
        this.error = 'Failed to load activity types. Please try again later.';
      } finally {
        // Always set loading to false when operation completes
        this.loading = false;
      }
    },
    
    /**
     * Handles newsletter subscription form submission
     */
    async subscribeNewsletter() {
      // Validate form before proceeding
      if (!this.$refs.newsletterForm.validate()) return;
      
      // Set subscribing state to show loading indicator
      this.subscribing = true;
      
      try {
        // TODO: Replace with actual API call to subscribe user
        // await subscribeToNewsletter(this.email);
        
        // Simulate API call delay for demonstration
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Show success message to user
        this.snackbar = {
          show: true,
          text: 'Thank you for subscribing to our newsletter!',
          color: 'success'
        };
        
        // Clear email input and reset form validation
        this.email = '';
        this.$refs.newsletterForm.resetValidation();
      } catch (err) {
        // Log error and show user-friendly error message
        console.error('Error subscribing to newsletter:', err);
        this.snackbar = {
          show: true,
          text: 'Failed to subscribe. Please try again later.',
          color: 'error'
        };
      } finally {
        // Reset subscribing state
        this.subscribing = false;
      }
    },
    
    /**
     * Smoothly scrolls page to top
     */
    scrollToTop() {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    },
    
    /**
     * Updates SEO meta tags dynamically based on loaded content
     */
    updateMetaTags() {
      // Set the page title in browser tab
      document.title = 'Wellness Activity Types | tripleA';
      
      // Find or create meta description tag
      let metaDescription = document.querySelector('meta[name="description"]');
      if (!metaDescription) {
        metaDescription = document.createElement('meta');
        metaDescription.setAttribute('name', 'description');
        document.head.appendChild(metaDescription);
      }
      
      // Create dynamic description based on available activity types
      let description = 'Explore our diverse wellness offerings designed to support your body, mind, and personal growth at every stage of your wellness journey.';
      
      // If activity types are loaded, create more specific description
      if (this.activityTypes && this.activityTypes.length > 0) {
        // Get first 3 activity type names for description
        const typeNames = this.activityTypes
          .filter(type => type.typename)
          .map(type => type.typename)
          .slice(0, 3);
        
        // Create detailed description if type names exist
        if (typeNames.length > 0) {
          description = `Discover our ${this.activityTypes.length} wellness activity types including ${typeNames.join(', ')} and more. Programs designed for all experience levels.`;
        }
      }
      
      // Ensure description meets SEO best practices (150-160 characters)
      if (description.length > 160) {
        description = description.substring(0, 157) + '...';
      }
      
      // Set the meta description content
      metaDescription.setAttribute('content', description);
      
      // Set Open Graph tags for social media sharing
      this.setMetaTag('og:title', 'Wellness Activity Types | tripleA');
      this.setMetaTag('og:description', description);
      this.setMetaTag('og:type', 'website');
      this.setMetaTag('og:url', window.location.href);
      
      // Set Twitter Card meta tags for Twitter sharing
      this.setMetaTag('twitter:card', 'summary', true);
      this.setMetaTag('twitter:title', 'Wellness Activity Types | tripleA', true);
      this.setMetaTag('twitter:description', description, true);
      
      // Set canonical URL to prevent duplicate content issues
      let canonicalLink = document.querySelector('link[rel="canonical"]');
      if (!canonicalLink) {
        canonicalLink = document.createElement('link');
        canonicalLink.setAttribute('rel', 'canonical');
        document.head.appendChild(canonicalLink);
      }
      canonicalLink.setAttribute('href', window.location.href);
      
      // Add structured data for search engines
      this.addStructuredData();
    },
    
    /**
     * Helper method to set meta tags (Open Graph or Twitter)
     * @param {string} property - The meta tag property/name
     * @param {string} content - The content value
     * @param {boolean} nameAttr - Whether to use 'name' instead of 'property' attribute
     */
    setMetaTag(property, content, nameAttr = false) {
      // Find existing meta tag or create new one
      let metaTag = document.querySelector(`meta[${nameAttr ? 'name' : 'property'}="${property}"]`);
      if (!metaTag) {
        metaTag = document.createElement('meta');
        metaTag.setAttribute(nameAttr ? 'name' : 'property', property);
        document.head.appendChild(metaTag);
      }
      // Set the content attribute
      metaTag.setAttribute('content', content);
    },
    
    /**
     * Adds JSON-LD structured data for better search engine understanding
     */
    addStructuredData() {
      // Only add structured data if activity types are available
      if (!this.activityTypes || !this.activityTypes.length) return;
      
      // Create ItemList structured data schema for search engines
      const structuredData = {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        'itemListElement': this.activityTypes.map((activityType, index) => ({
          '@type': 'ListItem',
          'position': index + 1,
          'item': {
            '@type': 'Course',
            'name': activityType.typename || 'Wellness Activity',
            'description': activityType.description || 'A wellness activity offered at tripleA',
            'provider': {
              '@type': 'Organization',
              'name': 'tripleA',
              'url': window.location.origin
            }
          }
        }))
      };
      
      // Find existing schema script tag or create new one
      let scriptTag = document.querySelector('#activity-types-schema');
      if (!scriptTag) {
        scriptTag = document.createElement('script');
        scriptTag.setAttribute('id', 'activity-types-schema');
        scriptTag.setAttribute('type', 'application/ld+json');
        document.head.appendChild(scriptTag);
      }
      // Set the structured data as JSON string
      scriptTag.textContent = JSON.stringify(structuredData);
    }
  },
  
  // Navigation guard: called before entering this route
  beforeRouteEnter(to, from, next) {
    next(() => {
      // Set page title when route is entered
      document.title = 'Wellness Activity Types | tripleA';
    });
  },
  
  // Navigation guard: called when route is updated (same component, different params)
  beforeRouteUpdate(to, from, next) {
    // Set page title when route is updated
    document.title = 'Wellness Activity Types | tripleA';
    next();
  }
}
</script>

<style scoped>
/* Main page container styling */
.types-page {
  background-color: #f9f9f9;
  min-height: 100vh;
}

/* Header section styling with padding for navbar clearance */
.header-section {
  background-color: #f9f9f9;
  padding-top: 80px;
  padding-bottom: 60px;
}

/* Newsletter section styling with top border */
.newsletter-section {
  border-top: 1px solid #E0E0E0;
}

/* Button styling override */
.v-btn {
  text-transform: none;
  font-weight: 500;
}

/* Mobile responsive styles */
@media (max-width: 600px) {
  /* Reduced padding for mobile header section */
  .header-section {
    padding-top: 40px;
    padding-bottom: 30px;
  }
  
  /* Smaller font size for mobile header */
  .header-section h1 {
    font-size: 2rem !important;
  }
}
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
</style>