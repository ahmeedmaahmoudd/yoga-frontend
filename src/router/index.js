// router/index.js - Add the Types route to the existing router

// Import Vue Router functions for creating the router
import { createRouter, createWebHistory } from 'vue-router'

// Import all view components that will be used in routing
import HomeView from '../views/HomeView.vue'
import AboutPage from '../views/AboutView.vue'
import ContactView from '../views/ContactView.vue'
import TeamView from '../views/TeamView.vue'
import TeacherDetailView from '../views/TeacherDetailView.vue'
import ActivitiesView from '../views/ActivitesView.vue'
import ActivityDetailView from '../views/ActivityDetailsView.vue'
import TypesView from '../views/TypesView.vue' // Import the new Types view
import ActivityTypeDetailsView from '../views/ActivityTypeDetailsView.vue' // Import the new Types view
import HighlightsView from '../views/HighlightsView.vue'

// Define all application routes
const routes = [
  // Home page route - root path
  { path: '/', name: 'Home', component: HomeView },
  
  // future pages:
  // Team route with lazy loading (duplicate - see below for the main one)
  { path: '/team', component: () => import('../views/TeamView.vue') },
  
  // About page route
  { path: '/about', name: 'About', component: AboutPage },
  
  // Contact page route
  { path: '/contact', name: 'Contact', component: ContactView },
  
  // Team page route (main team route)
  { path: '/team', name: 'Team', component: TeamView },
  
  // Highlights page route
  { path: '/highlights', name: 'Highlights', component: HighlightsView },
  
  // Individual teacher detail route with dynamic ID parameter
  { path: '/team/:id', name: 'TeacherDetail', component: TeacherDetailView },
  
  // Activities listing page route
  {
    path: '/activities',
    name: 'Activities',
    component: ActivitiesView
  },
  
  // Individual activity detail route with dynamic ID parameter
  {
    path: '/activities/:id',
    name: 'ActivityDetail',
    component: ActivityDetailView
  },
  
  // New Types route - displays activity types listing
  {
    path: '/types',
    name: 'Types',
    component: TypesView
  },
  
  // Activity Type Detail route - displays individual activity type details with dynamic ID parameter
  {
    path: '/activity-types/:id',
    name: 'ActivityTypeDetail',
    component: ActivityTypeDetailsView
  }
]

// Create the router instance with web history mode and defined routes
const router = createRouter({
  history: createWebHistory(), // Use HTML5 history mode for clean URLs
  routes // Pass the routes array to the router
})

// Export the router instance for use in the main application
export default router