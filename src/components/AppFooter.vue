<template>
 <div class="footer-container">
<v-container>
<div class="footer-content">
<div class="contact-info">
<span class="footer-item"><strong>Address:</strong> VIA CAMILLO GOLGI 20 - 20133 Milano (MI)</span>
<span class="footer-item"><strong>Telephone:</strong> +39 02 2399 2676</span>
<span class="footer-item"><strong>E-mail:</strong> triple_a_yoga@gmail.com</span>
</div>
<div class="social-icons">
<v-btn icon class="icon-btn" href="https://facebook.com" target="_blank">
<v-icon>mdi-facebook</v-icon>
</v-btn>
<v-btn icon class="icon-btn" href="https://x.com" target="_blank">
  <v-icon size="36">mdi-alpha-x</v-icon>
</v-btn>

<v-btn icon class="icon-btn" href="https://instagram.com" target="_blank">
<v-icon>mdi-instagram</v-icon>
</v-btn>
</div>
</div>
</v-container>
</div>
</template>
<script>
export default {
name: 'AppFooter',
}
</script>
<style scoped>
.footer-container {
background-color: #C2C1C1;
color: #2E7D32;
padding: 15px 0;
}
.footer-content {
display: flex;
justify-content: space-between;
align-items: center;
flex-wrap: wrap;
}
.contact-info {
display: flex;
flex-wrap: wrap;
}
.footer-item {
margin-right: 30px;
font-size: 14px;
color: #2E7D32;
}
.social-icons {
display: flex;
gap: 10px;
}
.icon-btn {
background-color: #2E7D32;
color: white !important;
border-radius: 50%;
width: 36px;
height: 36px;
min-width: 36px;
padding: 0;
}
.icon-btn .v-icon {
font-size: 20px;
}
@media (max-width: 960px) {
.footer-content {
flex-direction: column;
align-items: flex-start;
 }
.contact-info {
margin-bottom: 15px;
 }
.footer-item {
margin-bottom: 8px;
margin-right: 15px;
 }
}
</style>