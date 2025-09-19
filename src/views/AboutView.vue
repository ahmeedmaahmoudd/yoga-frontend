<template>
  <!-- Main container for the entire about page -->
  <div class="about-page-container">
    <!-- Navigation bar component -->
    <AppNavbar />
    <AppBreadcrumbs />
    <!-- Main content area -->
    <main class="content-container">
      <!-- About section containing mission statement and yoga image -->
      <section class="about-section">
        <header>
          <!-- Main page title -->
          <h1 class="about-title">About us</h1>
        </header>

        <!-- Mission statement paragraph using custom Paragraph component -->
        <Paragraph className="mission-statement">
          At Tripple A, we believe yoga is more than just movement; it's a path to deeper self-awareness, balance, and peace.
          Our mission is to create a welcoming and inclusive space where individuals of all levels and backgrounds can explore
          the transformative power of yoga.
        </Paragraph>

        <!-- Hero image container for yoga sunset photo -->
        <figure class="yoga-image-container">
          <img src="@/assets/yoga-sunset.jpg" alt="Yoga practitioner in a peaceful pose at sunset on the beach" class="yoga-image" />
        </figure>

        <!-- Additional about paragraphs using ParagraphGroup component -->
        <ParagraphGroup :paragraphs="aboutParagraphs" />
      </section>

      <!-- Partners section showcasing partnerships and collaboration opportunities -->
      <section class="partners-section">
        <header>
          <!-- Partners section title -->
          <h2 class="partners-title">Why Become a Partner?</h2>
        </header>

        <!-- Container for partner logo images -->
        <div class="partners-images">
          <!-- Spotify partner logo -->
          <figure class="partner-image-container">
            <img src="@/assets/spotify-logo.jpg" alt="Spotify - Music streaming partner of Tripple A Yoga" class="partner-image" />
          </figure>
          <!-- Raw Africa partner logo -->
          <figure class="partner-image-container">
            <img src="@/assets/rawAfricalLogo.png" alt="Raw Africa - Natural wellness products partner" class="partner-image" />
          </figure>
        </div>

        <!-- Partner information paragraphs using ParagraphGroup component -->
        <ParagraphGroup :paragraphs="partnerParagraphs" className="partners-text" />

        <!-- Contact button container -->
        <div class="contact-button-container">
          <!-- Custom button that navigates to contact page -->
          <CustomButton label="Contact Us Now" :onClick="goToContactPage" aria-label="Navigate to our contact page" />
        </div>
      </section>
    </main>

    <!-- Footer component -->
    <AppFooter />
  </div>
</template>

<script>
// Import required components
import AppNavbar from '@/components/AppNavbar.vue'
import AppFooter from '@/components/AppFooter.vue'
import CustomButton from '@/components/customFields/CustomButton.vue'
import Paragraph from '@/components/About/AppParagraph.vue'
import ParagraphGroup from '@/components/About/ParagraphGroup.vue'
import AppBreadcrumbs from '@/components/AppBreadcrumbs.vue'

// Import useHead if available, or use your existing meta solution
// If you don't have @vueuse/head installed, you can remove this import
// import { useHead } from '@vueuse/head'

export default {
  // Component name for debugging and Vue DevTools
  name: 'AboutView',
  
  // Register imported components for use in template
  components: {
    AppNavbar,
    AppFooter,
    CustomButton,
    Paragraph,
    AppBreadcrumbs,
    ParagraphGroup
  },
  
  // Lifecycle hook that runs when component instance is created
  created() {
    // Set the browser tab title for SEO and user experience
    document.title = 'About Tripple A Yoga - Mindfulness, Community & Holistic Wellness';
    
    // Add structured data markup for better SEO
    this.addStructuredData();
  },
  
  // Component's reactive data properties
  data() {
    return {
      // Array of paragraphs for the main about section
      // These describe the studio's philosophy and offerings
      aboutParagraphs: [
        'Founded on the principles of mindfulness, breath, and community, our studio offers a variety of classes including Hatha, Vinyasa, Yin, and restorative yoga. Whether you\'re a beginner or a seasoned practitioner, our experienced instructors are here to guide you with compassion and skill, helping you build strength, flexibility, and inner calm.',
        'We are passionate about cultivating a sense of connection—within ourselves and with each other. Our studio is a sanctuary for personal growth, healing, and holistic well-being. Through movement, stillness, and community events, we invite you to discover the fullness of your practice and the joy of living in the present moment.'
      ],
      
      // Array of paragraphs for the partners section
      // These explain partnership benefits and highlight current partnerships
      partnerParagraphs: [
        'Partnering with us means becoming part of a vibrant and health-conscious community that values wellness, creativity, and authenticity. Whether you\'re a local business, a lifestyle brand, or a global company, we offer unique opportunities to connect with our engaged audience through collaborative events, promotions, and shared values.',
        'We\'re proud to partner with globally recognized platforms like Spotify and purpose-driven brands like Raw African. Through our collaboration with Raw African, our members enjoy access to natural, ethically sourced wellness products that support holistic living and celebrate African heritage. With Spotify, we\'ve curated custom playlists to elevate your yoga experience both in and out of the studio—because music and movement are powerful together.',
        'These partnerships reflect our commitment to bringing thoughtful, enriching experiences to our community every day.'
      ]
    }
  },
  
  // Component methods for handling user interactions and functionality
  methods: {
    // Navigate to the contact page when contact button is clicked
    goToContactPage() {
      this.$router.push('/contact')
    },
    
    // Add structured data (JSON-LD) to the page head for SEO
    // This helps search engines understand the business information
    addStructuredData() {
      // Define structured data object following schema.org standards
      const structuredData = {
        "@context": "https://schema.org",
        "@type": "Organization",
        "name": "Tripple A Yoga",
        "description": "A yoga studio offering Hatha, Vinyasa, Yin, and restorative yoga classes for all levels in a welcoming community.",
        "url": "https://yourwebsite.com",
        "logo": "https://yourwebsite.com/logo.png",
        "sameAs": [
          "https://www.facebook.com/trippleayoga",
          "https://www.instagram.com/trippleayoga"
        ],
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "123 Yoga Street",
          "addressLocality": "Yoga City",
          "addressRegion": "YG",
          "postalCode": "12345",
          "addressCountry": "US"
        },
        "offers": {
          "@type": "Offer",
          "name": "Yoga Classes",
          "description": "Various yoga classes including Hatha, Vinyasa, Yin, and restorative yoga."
        }
      };
      
      // Create a script element to hold the JSON-LD structured data
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.innerHTML = JSON.stringify(structuredData);
      // Add the script to the document head
      document.head.appendChild(script);
    }
  },
  
  // Navigation guard that runs before entering this route
  // Ensures the title is updated when navigating away and back
  beforeRouteEnter(to, from, next) {
    next(() => {
      document.title = 'About Tripple A Yoga - Mindfulness, Community & Holistic Wellness';
    });
  },

  // Navigation guard that runs when component is reused but props change
  // Also updates title for consistency
  beforeRouteUpdate(to, from, next) {
    document.title = 'About Tripple A Yoga - Mindfulness, Community & Holistic Wellness';
    next();
  }
}
</script>


<style scoped>
/* Main container styling - creates full height layout with flex */
.about-page-container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: #f9f9f9;
}

/* Content container - centers content and adds padding */
.content-container {
  max-width: 1200px;
  width: 100%;
  margin: 0 auto;
  padding: 20px;
  flex: 1; /* Takes remaining space between header and footer */
}

/* Main about title styling */
.about-title {
  color: #b17d4a; /* Warm brown color matching brand */
  font-size: 2.5rem;
  font-weight: 500;
  text-align: center;
  margin-bottom: 25px;
  margin-top: 70px; /* Space for fixed navbar */
  text-shadow: 0 4px 4px rgba(0, 0, 0, 0.25); /* Subtle shadow for depth */
}

/* Mission statement paragraph styling */
.mission-statement {
  margin-bottom: 25px;
  line-height: 1.6; /* Improved readability */
  color: #283618; /* Dark green color for text */
}

/* Container for the hero yoga image */
.yoga-image-container {
  width: 100%;
  height: 350px;
  overflow: hidden; /* Ensures image doesn't break container */
  margin-bottom: 25px;
  border-radius: 4px; /* Subtle rounding */
}

/* Hero yoga image styling */
.yoga-image {
  width: 100%;
  height: 100%;
  object-fit: cover; /* Maintains aspect ratio while filling container */
}

/* General about text styling */
.about-text {
  margin-bottom: 20px;
  line-height: 1.6;
  color: #283618;
}

/* Partners section spacing */
.partners-section {
  margin-top: 40px; /* Separates from about section */
}

/* Partners section title styling */
.partners-title {
  color: #3c613e; /* Slightly different green for hierarchy */
  font-size: 1.8rem;
  font-weight: 500;
  margin-bottom: 25px;
}

/* Container for partner logo images */
.partners-images {
  display: flex;
  justify-content: space-between; /* Equal spacing */
  margin-bottom: 25px;
  gap: 20px; /* Space between images */
}

/* Individual partner image container */
.partner-image-container {
  width: 48%; /* Takes roughly half width with gap */
  height: 220px;
  overflow: hidden;
  border-radius: 4px;
  display: flex;
  align-items: center; /* Vertically center image */
  justify-content: center; /* Horizontally center image */
}

/* Partner logo image styling */
.partner-image {
  width: 100%;
  height: 100%;
  object-fit: contain; /* Maintains logo proportions without cropping */
}

/* Partners text content styling */
.partners-text {
  margin-bottom: 20px;
  line-height: 1.6;
  color: #283618;
}

/* Container for the contact button */
.contact-button-container {
  margin-top: 30px;
  margin-bottom: 30px;
  text-align: center; /* Centers the button horizontally */
}

/* Contact button styling */
.contact-button {
  color: white !important;
  font-size: 1.1rem;
  font-weight: 500;
  padding: 12px 24px;
  text-transform: none; /* Prevents automatic capitalization */
  width: auto; /* Button only takes space needed for text */
  min-width: unset; /* Removes default Vuetify min-width */
  
  display: inline-flex; /* Inline element behavior */
  justify-content: center; /* Horizontally center the text */
  align-items: center; /* Vertically center the text */
  background-color: #BC6C25 !important; /* Brand orange color */
  transition: all 0.3s ease; /* Smooth transition for all properties */
}

/* Contact button hover state */
.contact-button:hover {
  background-color: #9e7032 !important; /* Darker orange on hover */
  color: white !important; /* Ensure text remains white */
}

/* Button content transition */
.contact-button .v-btn__content {
  transition: all 0.3s ease; /* Smooth transition for the text */
}

/* Button content hover effect */
.contact-button:hover .v-btn__content {
  font-size: 1.2rem; /* Slightly increase font size on hover */
}

/* Responsive design for tablets and mobile devices */
@media (max-width: 768px) {
  /* Smaller title on mobile */
  .about-title {
    font-size: 2rem;
  }
  
  /* Smaller partners title on mobile */
  .partners-title {
    font-size: 1.5rem;
  }
  
  /* Stack partner images vertically on mobile */
  .partners-images {
    flex-direction: column;
  }
  
  /* Full width partner images on mobile */
  .partner-image-container {
    width: 100%;
    margin-bottom: 15px;
  }
  
  /* Shorter yoga image on mobile */
  .yoga-image-container {
    height: 250px;
  }
}
</style>