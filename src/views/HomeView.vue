<template>
  <!-- Main application wrapper using Vuetify's v-app component -->
  <v-app>
    <!-- Header section containing navigation -->
    <header>
      <!-- Navigation bar component -->
      <Navbar />
    </header>
    
    <!-- Main content area -->
    <main>
      <!-- Hero section with primary messaging and call-to-action -->
      <HeroSection />
      <!-- Grid layout displaying available services -->
      <ServicesGrid />
    </main>
    
    <!-- Footer section with additional links and information -->
    <footer>
      <!-- Footer component -->
      <Footer />
    </footer>
  </v-app>
</template>

<script setup>
// Import required components
import Navbar from '@/components/AppNavbar.vue'
import HeroSection from '@/components/HeroSection.vue'
import ServicesGrid from '@/components/ServicesGrid.vue'
import Footer from '@/components/AppFooter.vue'
import { onMounted } from 'vue'

// SEO metadata configuration function
const updateMetaTags = () => {
  // Set the page title in the browser tab
  document.title = 'tripleA | Home page'
  
  // Create or update meta description tag for search engines
  let metaDescription = document.querySelector('meta[name="description"]')
  if (!metaDescription) {
    // Create new meta description element if it doesn't exist
    metaDescription = document.createElement('meta')
    metaDescription.setAttribute('name', 'description')
    document.head.appendChild(metaDescription)
  }
  // Set the content for meta description
  metaDescription.setAttribute('content', 'Discover our premium services designed to help you achieve your goals. We offer expert guidance, personalized solutions, and proven results with our comprehensive range of offerings.')
  
  // Create or update robots meta tag to control search engine crawling
  let metaRobots = document.querySelector('meta[name="robots"]')
  if (!metaRobots) {
    // Create new robots meta element if it doesn't exist
    metaRobots = document.createElement('meta')
    metaRobots.setAttribute('name', 'robots')
    document.head.appendChild(metaRobots)
  }
  // Allow search engines to index and follow links on this page
  metaRobots.setAttribute('content', 'index, follow')
  
  // Define Open Graph tags for social media sharing
  const ogTags = [
    { property: 'og:title', content: 'Your Business Name | Main Services and Offerings' },
    { property: 'og:description', content: 'Discover our premium services designed to help you achieve your goals. We offer expert guidance, personalized solutions, and proven results.' },
    { property: 'og:type', content: 'website' },
    { property: 'og:url', content: 'https://yourdomain.com' }
  ]
  
  // Loop through and create/update each Open Graph tag
  ogTags.forEach(tag => {
    let metaTag = document.querySelector(`meta[property="${tag.property}"]`)
    if (!metaTag) {
      // Create new Open Graph meta element if it doesn't exist
      metaTag = document.createElement('meta')
      metaTag.setAttribute('property', tag.property)
      document.head.appendChild(metaTag)
    }
    // Set the content for the Open Graph tag
    metaTag.setAttribute('content', tag.content)
  })
  
  // Create or update Twitter card meta tag for Twitter sharing
  let twitterCard = document.querySelector('meta[name="twitter:card"]')
  if (!twitterCard) {
    // Create new Twitter card element if it doesn't exist
    twitterCard = document.createElement('meta')
    twitterCard.setAttribute('name', 'twitter:card')
    document.head.appendChild(twitterCard)
  }
  // Set Twitter card type to large image format
  twitterCard.setAttribute('content', 'summary_large_image')
  
  // Create or update canonical URL link to prevent duplicate content issues
  let canonicalLink = document.querySelector('link[rel="canonical"]')
  if (!canonicalLink) {
    // Create new canonical link element if it doesn't exist
    canonicalLink = document.createElement('link')
    canonicalLink.setAttribute('rel', 'canonical')
    document.head.appendChild(canonicalLink)
  }
  // Set the canonical URL for this page
  canonicalLink.setAttribute('href', 'https://yourdomain.com')
  
  // Define structured data for search engines using JSON-LD format
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    'name': 'Your Business Name',
    'url': 'https://yourdomain.com',
    'description': 'Discover our premium services designed to help you achieve your goals.',
    'contactPoint': {
      '@type': 'ContactPoint',
      'telephone': '+1-123-456-7890',
      'contactType': 'customer service'
    }
  }
  
  // Create or update structured data script element
  let structuredDataScript = document.querySelector('#schema-org-script')
  if (!structuredDataScript) {
    // Create new structured data script element if it doesn't exist
    structuredDataScript = document.createElement('script')
    structuredDataScript.setAttribute('id', 'schema-org-script')
    structuredDataScript.setAttribute('type', 'application/ld+json')
    document.head.appendChild(structuredDataScript)
  }
  // Insert the structured data as JSON string
  structuredDataScript.textContent = JSON.stringify(structuredData)
}

// Execute meta tag updates when the component is mounted to the DOM
onMounted(() => {
  updateMetaTags()
})
</script>