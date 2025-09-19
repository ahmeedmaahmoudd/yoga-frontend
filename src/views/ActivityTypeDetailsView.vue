// File: views/ActivityTypeDetailView.vue
<template>
  <div class="activity-type-detail">
    <!-- Navigation bar component -->
    <AppNavbar />

    <main>
      <!-- Loading state section - shown when data is being fetched -->
      <section v-if="loading" class="py-16 text-center" aria-label="Loading">
        <div class="container">
          <!-- Vuetify circular progress indicator -->
          <v-progress-circular indeterminate color="#3C673F" size="64" aria-label="Loading indicator" />
          <p class="mt-4">Loading activity details...</p>
        </div>
      </section>

      <!-- Error state section - shown when there's an error fetching data -->
      <section v-else-if="error" class="py-16 text-center" aria-label="Error message">
        <div class="container">
          <!-- Display error message -->
          <p class="text-h6 error--text">{{ error }}</p>
          <!-- Retry button to attempt fetching data again -->
          <v-btn color="#B6773F" class="mt-4 text-white" @click="fetchActivityTypeDetail">
            Try Again
          </v-btn>
        </div>
      </section>

      <!-- Main content section - shown when data is successfully loaded -->
      <article v-else class="py-10 px-4" style="background-color: #f5f5f5;">
        <!-- Breadcrumb navigation moved inside the gray background section -->
        <div class="container " style="max-width: 1000px;">
          <AppBreadcrumbs :custom-breadcrumbs="customBreadcrumbs" />
        </div>
        
        <div class="container mx-auto" style="max-width: 1000px;" >
          <!-- Page header with main title -->
          <header>
            <header>
              <h1 class="page-title">Our Types</h1>
            </header>
          </header>
          
          <!-- Activity type details section -->
          <section class="white-box mx-auto mb-12" aria-labelledby="activity-type-title">
            <!-- Activity type name as section heading -->
            <h2 id="activity-type-title" class="text-center font-weight-bold mb-4" style="color: #3C673F; font-size: 2rem;">
              {{ activityType.typename }}
            </h2>

            <!-- Long description of the activity type -->
            <p class="text-center mx-auto mb-6" style="max-width: 750px; color: #333;">
              {{ activityType.long_description }}
            </p>

            <!-- Activity type image with responsive sizing -->
            <v-img
              :src="activityType.image_url"
              :alt="activityType.typename + ' - ' + activityType.short_description"
              class="mx-auto rounded-lg"
              max-width="800"
              height="auto"
              cover
            />
          </section>

          <!-- Benefits section listing what users gain from this activity type -->
          <section class="mb-12" aria-labelledby="benefits-heading">
            <h3 id="benefits-heading" class="font-weight-bold mb-4" style="color: #3C673F; font-size: 1.5rem;">
              What's in It for You?
            </h3>
            <!-- Unordered list of benefits parsed from benefits string -->
            <ul class="benefits-list mb-6" style="color: #333;">
              <li v-for="(benefit, i) in benefitsList" :key="i">{{ benefit }}</li>
            </ul>
          </section>

          <!-- Available activities section - only shown if activities exist -->
          <section v-if="activityType.activities && activityType.activities.length" aria-labelledby="available-activities-heading">
            <h2 id="available-activities-heading" class="text-h4 font-weight-bold mb-6" style="color: #3C673F;">
              Available Activities
            </h2>
            <!-- Responsive grid layout for activity cards -->
            <v-row>
              <v-col
                v-for="activity in activityType.activities"
                :key="activity.id"
                cols="12" md="6" lg="4"
                class="mb-4"
              >
                <!-- Individual activity card component with click handler for booking -->
                <ActivityCard
                  :activity="activity"
                  @click="bookActivity(activity.id)"
                />
              </v-col>
            </v-row>
            <!-- Navigation back to types listing -->
            <nav class="back-button-container text-center mt-6">
              <v-btn color="#3c613e" @click="goBack" text class="mx-auto">
                <v-icon left>mdi-arrow-left</v-icon> Back to types
              </v-btn>
            </nav>
          </section>
        </div>
      </article>
    </main>

    <!-- Footer component -->
    <AppFooter />
  </div>
</template>

<script>
// Import required components
import AppNavbar from '@/components/AppNavbar.vue';
import AppFooter from '@/components/AppFooter.vue';
import AppBreadcrumbs from '@/components/AppBreadcrumbs.vue';
import ActivityCard from '@/components/Activities/ActivityCard.vue';
// Import API service for fetching activity type details
import { getActivityTypeDetails } from '@/services/api';

export default {
  name: 'ActivityTypeDetailView',
  // Register imported components
  components: { 
    AppNavbar, 
    AppFooter, 
    AppBreadcrumbs,
    ActivityCard 
  },
  // Component data properties
  data: () => ({
    activityType: null,      // Stores the fetched activity type data
    loading: true,           // Loading state flag
    error: null,             // Error message storage
    customBreadcrumbs: null  // Custom breadcrumb configuration
  }),
  computed: {
    // Parse benefits string into array by splitting on \n
    benefitsList() {
      return this.activityType?.benefits?.split('\\n') || [];
    },
    // Generate meta information for SEO and social sharing
    metaInfo() {
      // Set page title based on activity type or default
      const title = this.activityType 
        ? `${this.activityType.typename} | tripleA Activities` 
        : 'Activity Types | tripleA';
        
      // Set description with fallback logic
      let description = 'Explore our various activity types and find the perfect experience for you.';
      
      if (this.activityType) {
        description = this.activityType.short_description || this.activityType.long_description;
        // Truncate description if too long for meta tags
        if (description && description.length > 157) {
          description = description.substring(0, 157) + '...';
        }
        // Fallback description if none provided
        description = description || `Learn more about ${this.activityType.typename} activities and book your next adventure with tripleA.`;
      }

      // Return complete meta information object
      return {
        title: title,
        meta: [
          // Standard meta tags
          { vmid: 'description', name: 'description', content: description },
          // Open Graph meta tags for social sharing
          { vmid: 'og:title', property: 'og:title', content: title },
          { vmid: 'og:description', property: 'og:description', content: description },
          { vmid: 'og:type', property: 'og:type', content: 'website' },
          // Conditional image tag if image exists
          this.activityType?.image_url ? { vmid: 'og:image', property: 'og:image', content: this.activityType.image_url } : {},
          // Twitter Card meta tags
          { vmid: 'twitter:title', name: 'twitter:title', content: title },
          { vmid: 'twitter:description', name: 'twitter:description', content: description },
          { vmid: 'twitter:card', name: 'twitter:card', content: 'summary_large_image' }
        ],
        // Structured data for search engines
        script: [
          {
            vmid: 'ld-json',
            type: 'application/ld+json',
            json: {
              '@context': 'https://schema.org',
              '@type': 'WebPage',
              'name': title,
              'description': description,
              'mainEntity': {
                '@type': 'Service',
                'name': this.activityType ? this.activityType.typename : 'Activity Types',
                'description': this.activityType ? this.activityType.long_description : 'Our activity types',
                'provider': {
                  '@type': 'Organization',
                  'name': 'tripleA Activities'
                }
              }
            }
          }
        ]
      };
    }
  },
  watch: {
    // Watch for changes in activityType data
    'activityType': {
      handler(newActivityType) {
        // Update document title and breadcrumbs when activity type data changes
        if (newActivityType && newActivityType.typename) {
          document.title = `${newActivityType.typename} | tripleA Activities`;
          // Call updateBreadcrumbs whenever activityType changes
          this.updateBreadcrumbs();
        }
      },
      deep: true  // Deep watch to catch nested property changes
    }
  },
  // Lifecycle hook - called after component is created
  created() {
    this.fetchActivityTypeDetail();
  },
  methods: {
    // Fetch activity type details from API
    async fetchActivityTypeDetail() {
      try {
        this.loading = true;
        // Get activity type ID from route parameters
        const id = this.$route.params.id;
        // Fetch data from API
        this.activityType = await getActivityTypeDetails(id);
        
        // Set page title once we have activity type data
        if (this.activityType && this.activityType.typename) {
          document.title = `${this.activityType.typename} | tripleA Activities`;
          // Update breadcrumbs after we have the data
          this.updateBreadcrumbs();
        }
      } catch (err) {
        // Handle API errors
        this.error = 'Failed to load activity details.';
        document.title = 'Activity Type Not Found | tripleA';
      } finally {
        // Always set loading to false when done
        this.loading = false;
      }
    },
    
    // Update breadcrumb navigation with current activity type
    updateBreadcrumbs() {
      if (this.activityType && this.activityType.typename) {
        // Create custom breadcrumbs with the actual activity type name
        this.customBreadcrumbs = [
          { text: 'TRIPLE A', to: '/' },           // Home link
          { text: 'TYPES', to: '/types' },        // Types listing link
          { text: this.activityType.typename.toUpperCase(), to: null }  // Current page (no link)
        ];
      }
    },
    // Navigate to specific activity booking page
    bookActivity(id) {
      this.$router.push(`/activities/${id}`);
    },
    // Navigate back to activity types listing
    goBack() {
      this.$router.push('/types/');
    }
  },
  // Route guard - called before entering this route
  beforeRouteEnter(to, from, next) {
    next(() => {
      // Set a default title initially before data loads
      document.title = 'Activity Type Details | tripleA';
    });
  },
  // Route guard - called when route updates but component is reused
  beforeRouteUpdate(to, from, next) {
    // Keep a generic title until we have actual data
    document.title = 'Activity Type Details | tripleA';
    next();
  }
};
</script>

<style scoped>
/* Styled container for content sections */
.white-box {
  background: #fff;
  border-radius: 8px;
  padding: 32px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
}

/* Custom styling for benefits list */
.benefits-list {
  list-style: none;  /* Remove default bullet points */
  padding: 0;
}

/* Individual benefit list item styling */
.benefits-list li {
  position: relative;
  padding-left: 24px;     /* Space for custom checkmark */
  margin-bottom: 12px;
}

/* Custom checkmark bullet point */
.benefits-list li::before {
  content: '✓';           /* Checkmark character */
  position: absolute;
  left: 0;
  color: #3C673F;         /* Green color matching theme */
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