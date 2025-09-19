<template>
  <!-- Main container for the contact page -->
  <div class="contact-page-container">
    <!-- Navigation component at the top of the page -->
    <AppNavbar />
    
    <!-- Breadcrumb navigation showing current page location -->
    <AppBreadcrumbs :custom-breadcrumbs="breadcrumbs" />

    <main>
      <!-- Page header section with main title -->
      <header class="header-section">
        <h1 class="page-title">Contact Us</h1>
      </header>

      <!-- Hero image section with yoga class photo -->
      <section class="hero-image-container" aria-label="Hero image">
        <img src="@/assets/yoga-class.jpg" alt="Yoga meditation class with participants in a peaceful studio environment" class="hero-image">
      </section>

      <!-- Contact information section displaying address, phone, email and social links -->
      <section class="contact-info-section" aria-labelledby="contact-details">
        <!-- Hidden heading for screen readers -->
        <h2 id="contact-details" class="visually-hidden">Contact Details</h2>
        
        <!-- Contact details using semantic address element -->
        <address>
          <!-- Studio address -->
          <div class="info-item">
            <strong>Address:</strong> VIA CAMILLO GOLGI 20 - 20133 Milano (MI)
          </div>
          
          <!-- Phone number (clickable link) -->
          <div class="info-item">
            <strong>Telephone:</strong> <a>+39 02 2399 2676</a>
          </div>
          
          <!-- Email address with mailto link -->
          <div class="info-item">
            <strong>Email:</strong> <a href="mailto:triple_a_yoga@gmail.com">triple_a_yoga@gmail.com</a>
          </div>
        </address>
        
        <!-- Social media icons navigation -->
        <nav class="social-icons" aria-label="Social media links">
          <!-- Facebook link -->
          <a href="https://facebook.com" target="_blank" rel="noopener" class="social-icon facebook" aria-label="Visit our Facebook page">
            <v-icon>mdi-facebook</v-icon>
          </a>
          
          <!-- X (Twitter) link -->
          <a href="https://x.com" target="_blank" rel="noopener" class="social-icon twitter" aria-label="Visit our X (Twitter) page">
            <v-icon size="36">mdi-alpha-x</v-icon>
          </a>
          
          <!-- Instagram link -->
          <a href="https://instagram.com" target="_blank" rel="noopener" class="social-icon instagram" aria-label="Visit our Instagram page">
            <v-icon>mdi-instagram</v-icon>
          </a>
        </nav>
      </section>

      <!-- Contact form section -->
      <section class="contact-form-section" aria-labelledby="contact-form-title">
        <!-- Form section title -->
        <h2 id="contact-form-title" class="form-title">Contact Form</h2>
        <p class="form-subtitle">Have a question, feedback, or want to be a partner? We'd love to hear from you.</p>
        
        <!-- Vuetify form with validation -->
        <v-form
            ref="form"
            v-model="valid"
            lazy-validation
            class="contact-form"
            @submit.prevent="submitForm"
          >
          <!-- First row containing name and email fields -->
          <div class="form-row">
            <!-- First name input field -->
            <div class="form-group">
              <label for="firstname">First name (*)</label>
              <v-text-field
                required
                id="firstname"
                v-model="formData.firstName"
                placeholder="Jane"
                :rules="nameRules"
                outlined
                dense
                hide-details="auto"
                class="form-input"
              ></v-text-field>
            </div>
            
            <!-- Last name input field -->
            <div class="form-group">
              <label for="lastname">Last name (*)</label>
              <v-text-field
                required
                id="lastname"
                v-model="formData.lastName"
                placeholder="Smitherton"
                :rules="nameRules"
                outlined
                dense
                hide-details="auto"
                class="form-input"
              ></v-text-field>
            </div>
            
            <!-- Email address input field (wider than name fields) -->
            <div class="form-group email-group">
              <label for="email">Email address (*)</label>
              <v-text-field
                required
                id="email"
                v-model="formData.email"
                placeholder="email@janefakedomain.net"
                :rules="emailRules"
                outlined
                dense
                hide-details="auto"
                class="form-input"
                type="email"
              ></v-text-field>
            </div>
          </div>
          
          <!-- Message textarea field -->
          <div class="form-group message-group">
            <label for="message">Your message (*)</label>
            <v-textarea
              required
              id="message"
              v-model="formData.message"
              placeholder="Enter your question or message"
              :rules="messageRules"
              outlined
              hide-details="auto"
              class="form-input message-input"
              rows="6"
            ></v-textarea>
          </div>
          
          <!-- Required field note -->
          <div class="form-note">
            (*) Required Field
          </div>
          
          <!-- Submit button container -->
          <div class="submit-button-container">
            <CustomButton
              label="Submit"
              :onClick="submitForm"
              :disabled="!valid"
              type="submit"
            />
          </div>

        </v-form>
      </section>
    </main>
    
    <!-- Footer component -->
    <AppFooter />
    
    <!-- Success popup message component (shown after form submission) -->
    <PopUpMessage 
      :visible="showPopup" 
      title="Message Sent" 
      message="Thank you! Your message has been sent." 
      buttonText="Done" 
      @close="closePopup" 
    />
  </div>
</template>

<script>
// Import all required components
import AppNavbar from '@/components/AppNavbar.vue'
import AppFooter from '@/components/AppFooter.vue'
import AppBreadcrumbs from '@/components/AppBreadcrumbs.vue'
import PopUpMessage from '@/components/PopUpMessage.vue'
import CustomButton from '@/components/customFields/CustomButton.vue'

export default {
  name: 'ContactView',
  
  // Register all imported components
  components: {
    AppNavbar,
    AppFooter,
    AppBreadcrumbs,
    PopUpMessage,
    CustomButton
  },
  
  // Component's reactive data
  data() {
    return {
      // Form validation state (true when all fields are valid)
      valid: false,
      
      // Controls visibility of success popup
      showPopup: false,
      
      // Breadcrumb navigation items
      breadcrumbs: [
        { text: 'TRIPLE A', to: '/' },
        { text: 'CONTACT US', to: null }
      ],
      
      // Form data object containing all form field values
      formData: {
        firstName: '',
        lastName: '',
        email: '',
        message: ''
      },
      
      // Validation rules for name fields (first name and last name)
      nameRules: [
        v => !!v || 'Name is required'
      ],
      
      // Validation rules for email field
      emailRules: [
        v => !!v || 'Email is required',
        v => /.+@.+\..+/.test(v) || 'Email must be valid'
      ],
      
      // Validation rules for message field
      messageRules: [
        v => !!v || 'Message is required'
      ]
    }
  },
  
  // Meta information for SEO and social sharing
  metaInfo() {
    return {
      // Page title
      title: 'Contact Us | tripleA Yoga and Fitness Studio',
      
      // Meta tags for SEO and social media
      meta: [
        { vmid: 'description', name: 'description', content: 'Contact tripleA Yoga Studio in Milano for inquiries, partnerships, or feedback. Our friendly team is available by phone, email, or through our contact form.' },
        { vmid: 'og:title', property: 'og:title', content: 'Contact Us | tripleA Yoga and Fitness Studio' },
        { vmid: 'og:description', property: 'og:description', content: 'Contact tripleA Yoga Studio in Milano for inquiries, partnerships, or feedback. Our friendly team is available by phone, email, or through our contact form.' },
        { vmid: 'og:type', property: 'og:type', content: 'website' },
        { vmid: 'og:url', property: 'og:url', content: 'https://tripleastudio.com/contact' },
        { vmid: 'twitter:title', name: 'twitter:title', content: 'Contact Us | tripleA Yoga and Fitness Studio' },
        { vmid: 'twitter:description', name: 'twitter:description', content: 'Contact tripleA Yoga Studio in Milano for inquiries, partnerships, or feedback. Our friendly team is available by phone, email, or through our contact form.' },
        { vmid: 'twitter:card', name: 'twitter:card', content: 'summary' }
      ],
      
      // Structured data for search engines (JSON-LD schema)
      script: [
        {
          vmid: 'ld-json-contact',
          type: 'application/ld+json',
          json: {
            '@context': 'https://schema.org',
            '@type': 'ContactPage',
            'name': 'Contact Us | tripleA Yoga and Fitness Studio',
            'description': 'Contact tripleA Yoga Studio in Milano for inquiries, partnerships, or feedback.',
            'mainEntity': {
              '@type': 'Organization',
              'name': 'tripleA Yoga Studio',
              'address': {
                '@type': 'PostalAddress',
                'streetAddress': 'VIA CAMILLO GOLGI 20',
                'addressLocality': 'Milano',
                'postalCode': '20133',
                'addressCountry': 'IT'
              },
              'telephone': '+39 02 2399 2676',
              'email': 'triple_a_yoga@gmail.com',
              'sameAs': [
                'https://facebook.com',
                'https://x.com',
                'https://instagram.com'
              ]
            }
          }
        }
      ]
    };
  },
  
  // Component methods
  methods: {
    /**
     * Handles form submission
     * Validates form, shows success popup, and resets form data
     */
    submitForm() {
      // Check if form passes validation
      if (this.$refs.form.validate()) {
        // Form submission logic here (currently just simulated)
        
        // Show success popup message
        this.showPopup = true;
        
        // Reset the form using Vuetify's reset method
        this.$refs.form.reset();
        
        // Manually reset form data object
        this.formData = {
          firstName: '',
          lastName: '',
          email: '',
          message: ''
        };
      }
    },
    
    /**
     * Closes the success popup and reloads the page
     */
    closePopup() {
      this.showPopup = false;
      window.location.reload();
    }
  },
  
  /**
   * Navigation guard: Called before entering this route
   * Sets the document title when navigating to this page
   */
  beforeRouteEnter(to, from, next) {
    next(() => {
      document.title = 'Contact Us | tripleA Yoga and Fitness Studio';
    });
  },
  
  /**
   * Navigation guard: Called when route is updated but component is reused
   * Updates document title when route changes but same component is used
   */
  beforeRouteUpdate(to, from, next) {
    document.title = 'Contact Us | tripleA Yoga and Fitness Studio';
    next();
  }
}
</script>

<style scoped>
/* Main container styles */
.contact-page-container {
  min-height: 100vh; /* Full viewport height minimum */
  display: flex;
  flex-direction: column;
  background-color: #f9f9f9; /* Light gray background */
  padding-top: 70px; /* Space for fixed navbar */
}

/* Header section containing page title */
.header-section {
  padding: 20px 0;
  display: flex;
  justify-content: center;
  align-items: center;
}

/* Main page title styling */
.page-title {
  color: #b17d4a; /* Brand brown color */
  font-size: 2.5rem;
  font-weight: 500;
}

/* Hero image container */
.hero-image-container {
  width: 100%;
  height: 300px;
  overflow: hidden; /* Crop image if needed */
  border-top: 3px solid #4682b4; /* Blue top border */
  border-bottom: 3px solid #4682b4; /* Blue bottom border */
}

/* Hero image styling */
.hero-image {
  width: 100%;
  height: 100%;
  object-fit: cover; /* Maintain aspect ratio while filling container */
}

/* Contact information section */
.contact-info-section {
  max-width: 800px;
  margin: 40px auto 20px; /* Center with vertical margins */
  display: flex;
  flex-direction: column;
  align-items: center;
  color: #3c613e; /* Brand green color */
  text-align: center;
}

/* Individual contact info items */
.info-item {
  margin-bottom: 12px;
  font-size: 1.1rem;
}

/* Social media icons container */
.social-icons {
  display: flex;
  gap: 15px; /* Space between icons */
  margin-top: 20px;
}

/* Individual social media icon styling */
.social-icon {
  background-color: #3c613e; /* Green background */
  color: white;
  width: 40px;
  height: 40px;
  border-radius: 50%; /* Circular shape */
  display: flex;
  align-items: center;
  justify-content: center;
  text-decoration: none; /* Remove underline */
}

/* Contact form section */
.contact-form-section {
  max-width: 800px;
  margin: 30px auto 60px; /* Center with margins */
  padding: 0 20px; /* Horizontal padding for mobile */
}

/* Form title styling */
.form-title {
  color: #3c613e; /* Brand green */
  font-size: 2rem;
  font-weight: 500;
  text-align: center;
  margin-bottom: 10px;
}

/* Form subtitle/description */
.form-subtitle {
  color: #333;
  text-align: center;
  margin-bottom: 30px;
}

/* Main form container */
.contact-form {
  margin-top: 20px;
}

/* Row container for form fields */
.form-row {
  display: flex;
  flex-wrap: wrap; /* Allow wrapping on smaller screens */
  gap: 20px; /* Space between form fields */
  margin-bottom: 20px;
}

/* Basic form group styling */
.form-group {
  flex: 1; /* Equal width distribution */
  min-width: 200px; /* Minimum width before wrapping */
}

/* Email field gets more space */
.email-group {
  flex: 2; /* Twice the width of other fields */
  min-width: 300px;
}

/* Message field container */
.message-group {
  margin-bottom: 10px;
}

/* All form inputs */
.form-input {
  width: 100%;
}

/* Form field labels */
label {
  display: block;
  margin-bottom: 8px;
  color: #333;
}

/* Required field note */
.form-note {
  font-size: 0.9rem;
  color: #666; /* Gray text */
  margin-bottom: 20px;
}

/* Submit button container */
.submit-button-container {
  margin-top: 30px;
  margin-bottom: 30px;
  text-align: center; /* Center the button horizontally */
}

/* Responsive design for mobile devices */
@media (max-width: 768px) {
  /* Stack form fields vertically on mobile */
  .form-row {
    flex-direction: column;
    gap: 10px;
  }
  
  /* Full width for all form groups on mobile */
  .form-group, .email-group {
    width: 100%;
  }
  
  /* Smaller title on mobile */
  .page-title {
    font-size: 2rem;
  }
  
  /* Shorter hero image on mobile */
  .hero-image-container {
    height: 200px;
  }
}

/* Screen reader only content (accessibility) */
.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  border: 0;
}
</style>