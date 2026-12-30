<script setup lang="ts">
import ContactLink from './ContactLink.vue';
</script>

<template>
  <section class="cta">
    <div class="wrap">
      <h2>Got something to move?</h2>
      <div class="actions">
        <a
          class="button"
          href="/quote/"
        >Get a quote</a>
        <ContactLink
          type="phone"
          class="button outline"
        />
        <ContactLink
          type="whatsapp"
          class="button outline"
        />
      </div>
    </div>
  </section>
</template>
