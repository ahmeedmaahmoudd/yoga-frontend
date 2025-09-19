<!-- Modified AppBreadcrumbs.vue with custom breadcrumbs prop -->
<template>
  <div class="breadcrumbs-container" v-if="displayBreadcrumbs.length > 0">
    <v-container>
      <nav aria-label="Breadcrumb navigation">
        <ol class="breadcrumbs-list">
          <li 
            v-for="(crumb, index) in displayBreadcrumbs" 
            :key="index"
            class="breadcrumb-item"
            :class="{ 'breadcrumb-current': index === displayBreadcrumbs.length - 1 }"
          >
            <!-- If it's the last item (current page) or no link, show as text -->
            <span 
              v-if="index === displayBreadcrumbs.length - 1 || !crumb.to"
              class="breadcrumb-text current"
              :aria-current="index === displayBreadcrumbs.length - 1 ? 'page' : undefined"
            >
              {{ crumb.text }}
            </span>
            
            <!-- If it's not the last item and has a link, show as router-link -->
            <router-link 
              v-else
              :to="crumb.to"
              class="breadcrumb-link"
              :aria-label="`Navigate to ${crumb.text}`"
            >
              {{ crumb.text }}
            </router-link>
            
            <!-- Separator (show for all except last item) -->
            <span 
              v-if="index < displayBreadcrumbs.length - 1" 
              class="breadcrumb-separator"
              aria-hidden="true"
            >
              /
            </span>
          </li>
        </ol>
      </nav>
    </v-container>
  </div>
</template>

<script>
import { getActivityTypeDetails } from '@/services/api';

export default {
  name: 'AppBreadcrumbs',
  
  props: {
    // Allow parent components to pass custom breadcrumbs
    customBreadcrumbs: {
      type: Array,
      default: null
    }
  },
  
  data() {
    return {
      dynamicRouteNames: {}
    };
  },
  
  computed: {
    displayBreadcrumbs() {
      // Use custom breadcrumbs if provided
      if (this.customBreadcrumbs) {
        return this.customBreadcrumbs;
      }
      
      // Get breadcrumbs from route meta
      if (this.$route.meta && this.$route.meta.breadcrumbs) {
        return this.$route.meta.breadcrumbs;
      }
      
      // Auto-generate breadcrumbs from path
      return this.generateBreadcrumbs();
    }
  },
  
  watch: {
    '$route': {
      immediate: true,
      handler(newRoute) {
        // Only attempt to fetch dynamic names if custom breadcrumbs aren't provided
        if (!this.customBreadcrumbs) {
          this.checkForDynamicRoutes(newRoute);
        }
      }
    }
  },
  
  methods: {
    async checkForDynamicRoutes(route) {
      // Check if we're on an activity type detail page
      if (route.path.includes('/types/') && route.params.id) {
        try {
          // Fetch the activity type details to get the actual name
          const activityType = await getActivityTypeDetails(route.params.id);
          if (activityType && activityType.typename) {
            // Store the activity type name for this route
            this.dynamicRouteNames[`/types/${route.params.id}`] = activityType.typename.toUpperCase();
            
            // Force a re-render
            this.$forceUpdate();
          }
        } catch (error) {
          console.error('Failed to fetch activity type name for breadcrumbs:', error);
        }
      }
    },
    
    generateBreadcrumbs() {
      const pathArray = this.$route.path.split('/').filter(path => path);
      const breadcrumbs = [];
      
      // Always start with home
      breadcrumbs.push({
        text: 'TRIPLE A',
        to: '/'
      });
      
      // Build breadcrumbs from path segments
      let currentPath = '';
      pathArray.forEach((segment, index) => {
        currentPath += `/${segment}`;
        
        // Get readable name for the segment
        const breadcrumbText = this.getSegmentName(segment, currentPath);
        
        // Don't add link for current page (last item)
        const isLast = index === pathArray.length - 1;
        
        breadcrumbs.push({
          text: breadcrumbText,
          to: isLast ? null : currentPath
        });
      });
      
      return breadcrumbs;
    },
    
    getSegmentName(segment, fullPath) {
      // First check if we have a dynamic name for this route (like activity type name)
      if (this.dynamicRouteNames[fullPath]) {
        return this.dynamicRouteNames[fullPath];
      }
      
      // Define custom names for specific routes
      const routeNames = {
        '/about': 'ABOUT',
        '/team': 'TEAM',
        '/highlights': 'HIGHLIGHTS',
        '/activities': 'ACTIVITIES',
        '/types': 'TYPES',
        '/contact': 'CONTACT US',
        '/privacy': 'PRIVACY POLICY',
        '/terms': 'TERMS OF SERVICE'
      };
      
      // Check if we have a custom name for this full path
      if (routeNames[fullPath]) {
        return routeNames[fullPath];
      }
      
      // For dynamic routes with IDs, you might want to fetch the actual name
      // For now, just capitalize and format the segment
      return this.formatSegmentName(segment);
    },
    
    formatSegmentName(segment) {
      // Convert kebab-case or snake_case to readable format
      return segment
        .replace(/[-_]/g, ' ')
        .split(' ')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
        .join(' ')
        .toUpperCase();
    }
  }
}
</script>

<style scoped>
.breadcrumbs-container {
  background-color: transparent;
  border-bottom: none;
  padding: 8px 0;
  margin-top: 64px;
}

.breadcrumbs-list {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  list-style: none;
  margin: 0;
  padding: 0;
  font-size: 14px;
}

.breadcrumb-item {
  display: flex;
  align-items: center;
}

.breadcrumb-link {
  color: rgb(43, 54, 28);
  text-decoration: none;
}

.breadcrumb-link:hover {
  color: rgb(43, 54, 28);
  background-color: rgba(43, 54, 28, 0.1);
  text-decoration: none;
}

.breadcrumb-text {
  color: rgb(43, 54, 28);
  text-decoration: none;
}

.breadcrumb-text.current {
  color: rgb(43, 54, 28);
  font-weight: bold;
  text-decoration: underline;
}

.breadcrumb-separator {
  margin: 0 4px;
  color: rgb(43, 54, 28);
  font-weight: 400;
}

/* Responsive adjustments */
@media (max-width: 600px) {
  .breadcrumbs-list {
    font-size: 12px;
  }
  
  .breadcrumb-link,
  .breadcrumb-text {
    padding: 2px 4px;
  }
  
  .breadcrumb-separator {
    margin: 0 2px;
  }
}

/* Dark mode support (if needed) */
@media (prefers-color-scheme: dark) {
  .breadcrumbs-container {
    border-bottom-color: #333;
  }
  
  .breadcrumb-link {
    color: rgb(43, 54, 28);
    text-decoration: none;
  }
  
  .breadcrumb-link:hover {
    background-color: rgba(43, 54, 28, 0.1);
    text-decoration: none;
  }
  
  .breadcrumb-text.current {
    color: rgb(43, 54, 28);
    font-weight: bold;
    text-decoration: underline;
  }
  
  .breadcrumb-separator {
    color: rgb(43, 54, 28);
  }
}</style>