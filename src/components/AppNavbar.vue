<!-- AppNavbar.vue - Responsive Navigation Bar -->
<template>
  <v-app-bar flat app color="#C2C1C1" class="responsive-navbar">
    <!-- Mobile: Hamburger Icon -->
    <v-app-bar-nav-icon 
      class="d-md-none hamburger-icon" 
      @click="drawer = !drawer"
    ></v-app-bar-nav-icon>
    
    <!-- Logo -->
    <div class="logo-container d-flex flex-column align-center" @click="goToHome">
      <img src="@/assets/logotriplea.png" alt="Triple A" class="logo-image" />
      <span class="logo-text">TRIPLE A</span>
    </div>
    
    <!-- Desktop Navigation Buttons -->
    <div class="nav-buttons d-none d-md-flex ml-auto">
      <v-btn
        v-for="(item, index) in menuItems"
        :key="index"
        :to="item.to"
        text
        :class="{
          'selected-nav-item': item.selected, 
          'nav-item': !item.selected
        }"
        class="nav-btn"
      >
        {{ item.title }}
      </v-btn>
    </div>
  </v-app-bar>
  
  <!-- Mobile Navigation Drawer -->
  <v-navigation-drawer 
    v-model="drawer" 
    temporary 
    location="left" 
    class="d-md-none mobile-drawer"
    width="280"
  >
    <v-list nav dense class="mobile-nav-list">
      <v-list-item
        v-for="(item, index) in menuItems"
        :key="index"
        :to="item.to"
        link
        :class="{'selected-mobile-item': item.selected}"
        @click="drawer = false"
        class="mobile-nav-item"
      >
        <v-list-item-title class="mobile-nav-title">{{ item.title }}</v-list-item-title>
      </v-list-item>
    </v-list>
  </v-navigation-drawer>
</template>

<script>
export default {
  name: 'AppNavbar',
  data() {
    return {
      drawer: false,
      menuItems: [
        { title: 'ABOUT', to: '/about', selected: false },
        { title: 'TEAM', to: '/team', selected: false },
        { title: 'HIGHLIGHTS', to: '/highlights', selected: false },
        { title: 'ACTIVITY TYPES', to: '/types', selected: false },
        { title: 'All CLASSES', to: '/activities', selected: false },
        { title: 'CONTACT US', to: '/contact', selected: false },
      ],
    };
  },
  created() {
    this.updateSelectedMenuItem();
  },
  watch: {
    '$route'() {
      this.updateSelectedMenuItem();
    }
  },
  methods: {
    goToHome() {
      this.$router.push('/');
      this.menuItems.forEach(item => item.selected = false);
    },
    selectMenuItem(index) {
      this.menuItems.forEach((item, idx) => {
        item.selected = idx === index;
      });
    },
    updateSelectedMenuItem() {
      const currentPath = this.$route.path;
      const index = this.menuItems.findIndex(item => item.to === currentPath);
      
      if (index !== -1) {
        this.selectMenuItem(index);
      } else {
        this.menuItems.forEach(item => item.selected = false);
      }
    }
  },
};
</script>

<style scoped>
/* Base navbar styling */
.responsive-navbar {
  z-index: 2000 !important;
  position: sticky;
  top: 0;
  width: 100%;
  padding: 0 16px;
}

/* Logo container responsive styling */
.logo-container {
  cursor: pointer;
  padding: 8px 16px;
  flex-shrink: 0;
  min-width: 0;
}

.logo-image {
  height: 40px;
  width: auto;
  max-width: 100%;
  object-fit: contain;
}

.logo-text {
  font-size: 0.75rem;
  font-weight: bold;
  color: #2e563f;
  margin-top: 4px;
  white-space: nowrap;
}

/* Hamburger icon styling */
.hamburger-icon {
  color: #285D2E !important;
  margin-right: 8px;
}

/* Desktop navigation styling - Full width with dynamic spacing */
.nav-buttons {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex: 1;
  max-width: 100%;
  padding-left: 20px;
  padding-right: 16px;
}

.nav-btn {
  text-transform: none;
  font-size: 1rem;
  padding: 8px 12px;
  transition: all 0.3s ease;
  white-space: nowrap;
  min-width: auto;
  flex: 1;
  max-width: none;
}

/* Default state */
.nav-item {
  color: #285D2E !important;
}

/* Hover state for default items */
.nav-item:hover {
  color: #285D2E !important;
  font-weight: bold !important;
  text-shadow: 0 1px 1px rgba(0, 0, 0, 0.2);
}

/* Selected state */
.selected-nav-item {
  color: #283618 !important;
  font-weight: bold !important;
  text-shadow: 0 1px 1px rgba(0, 0, 0, 0.3);
  text-decoration: underline !important;
}

/* Selected state hover */
.selected-nav-item:hover {
  color: #283618 !important;
}

/* Mobile drawer styling */
.mobile-drawer {
  z-index: 2500 !important;
  position: fixed !important;
}

.mobile-nav-list {
  padding-top: 20px;
}

.mobile-nav-item {
  padding: 12px 24px;
  margin: 4px 0;
  border-radius: 8px;
  transition: all 0.3s ease;
}

.mobile-nav-item:hover {
  background-color: rgba(40, 93, 46, 0.1);
}

.mobile-nav-title {
  font-size: 1rem;
  font-weight: 500;
  color: #285D2E;
  transition: all 0.3s ease;
}

/* Mobile menu selected item */
.selected-mobile-item .mobile-nav-title {
  color: #283618 !important;
  font-weight: bold !important;
  text-shadow: 0 1px 1px rgba(0, 0, 0, 0.3);
  text-decoration: underline !important;
}

/* Mobile menu item hover */
.mobile-nav-item:hover .mobile-nav-title {
  color: #285D2E !important;
  font-weight: bold !important;
  text-shadow: 0 1px 1px rgba(0, 0, 0, 0.2);
}

/* Responsive breakpoints */
/* Extra large screens (1400px and up) - Maximum spacing */
@media (min-width: 1400px) {
  .nav-buttons {
    padding-left: 60px;
    padding-right: 40px;
  }
  
  .nav-btn {
    font-size: 1.1rem;
    padding: 10px 24px;
  }
}

/* Large screens (1200px to 1399px) - Good spacing */
@media (min-width: 1200px) and (max-width: 1399px) {
  .nav-buttons {
    padding-left: 40px;
    padding-right: 30px;
  }
  
  .nav-btn {
    font-size: 1rem;
    padding: 8px 20px;
  }
}

/* Medium-large screens (992px to 1199px) - Reduced spacing */
@media (min-width: 992px) and (max-width: 1199px) {
  .nav-buttons {
    padding-left: 30px;
    padding-right: 20px;
  }
  
  .nav-btn {
    font-size: 0.95rem;
    padding: 8px 16px;
  }
}

/* Medium screens (768px to 991px) - Compact spacing */
@media (min-width: 768px) and (max-width: 991px) {
  .nav-buttons {
    padding-left: 20px;
    padding-right: 16px;
  }
  
  .nav-btn {
    font-size: 0.9rem;
    padding: 6px 12px;
  }
  
  .logo-text {
    font-size: 0.7rem;
  }
}

/* Tablet and mobile (under 768px) - Mobile view */
@media (max-width: 767px) {
  .responsive-navbar {
    padding: 0 8px;
  }
  
  .logo-container {
    padding: 6px 8px;
  }
  
  .logo-image {
    height: 35px;
  }
  
  .logo-text {
    font-size: 0.7rem;
  }
  
  .mobile-drawer {
    width: 280px !important;
  }
}

/* Small mobile screens (under 576px) */
@media (max-width: 575px) {
  .responsive-navbar {
    padding: 0 2px;
  }
  
  .logo-container {
    padding: 4px 6px;
  }
  
  .logo-image {
    height: 30px;
  }
  
  .logo-text {
    font-size: 0.65rem;
  }
  
  .hamburger-icon {
    margin-right: 4px;
  }
  
  .mobile-drawer {
    width: 260px !important;
  }
  
  .mobile-nav-item {
    padding: 10px 20px;
  }
  
  .mobile-nav-title {
    font-size: 0.9rem;
  }
}

/* Very small screens (under 400px) */
@media (max-width: 399px) {
  .logo-image {
    height: 28px;
  }
  
  .logo-text {
    font-size: 0.6rem;
  }
  
  .mobile-drawer {
    width: 240px !important;
  }
}

/* Ensure proper flex behavior on all screen sizes */
.v-app-bar {
  width: 100% !important;
  overflow: hidden;
}

.v-app-bar .v-toolbar__content {
  display: flex;
  align-items: center;
  width: 100%;
  max-width: 100%;
  padding: 0;
}

.v-app-bar .v-toolbar__content > * {
  flex-shrink: 0;
}

/* Make nav-buttons expandable on desktop */
@media (min-width: 768px) {
  .nav-buttons {
    flex-shrink: 1;
    flex-grow: 1;
    min-width: 0;
  }
}
</style>