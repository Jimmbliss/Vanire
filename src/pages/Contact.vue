<script setup lang="ts">
import ContactLink from '../components/ContactLink.vue';
</script>

<template>
  <section class="section">
    <div class="wrap">
      <h1>Contact us</h1>
      <p class="lead">
        We're launching soon. Contact details will be added before bookings open.
      </p>
      <div class="cards">
        <div class="card">
          <h2 class="h3">
            Phone
          </h2><ContactLink type="phone" />
        </div>
        <div class="card">
          <h2 class="h3">
            WhatsApp
          </h2><ContactLink type="whatsapp" />
        </div>
        <div class="card">
          <h2 class="h3">
            Email
          </h2><ContactLink type="email" />
        </div>
      </div>
      <h2>Business deliveries</h2>
      <p>Tell us your collection point, usual drop-off areas, what you send and how often.</p>
    </div>
  </section>
</template>
