<script setup lang="ts">
import type { Component } from 'vue';
import ContactLink from './components/ContactLink.vue';
import { links, site } from './site';

defineProps<{ page: Component; current: string }>();

const nav = [
  { key: 'home', label: 'Home', href: '/' },
  { key: 'services', label: 'Services', href: '/services/' },
  { key: 'quote', label: 'Get a Quote', href: '/quote/' },
  { key: 'about', label: 'About', href: '/about/' },
  { key: 'contact', label: 'Contact', href: '/contact/' },
];
</script>

<template>
  <p class="launch">
    <strong>Launching soon.</strong> Bookings aren't open yet.
  </p>
  <header class="header">
    <div class="wrap header-row">
      <a
        class="brand"
        href="/"
      ><span
        class="logo-slot"
        aria-hidden="true"
      >Logo</span>{{ site.name }}</a>
      <nav aria-label="Main">
        <a
          v-for="item in nav"
          :key="item.key"
          :href="item.href"
          :aria-current="current === item.key ? 'page' : undefined"
        >{{ item.label }}</a>
      </nav>
      <ContactLink
        type="phone"
        class="header-phone"
      />
    </div>
  </header>

  <main>
    <component :is="page" />
  </main>

  <footer class="footer">
    <div class="wrap footer-row">
      <div>
        <strong>{{ site.name }}</strong>
        <p>Man and van and delivery in Barking and East London.</p>
      </div>
      <div class="footer-links">
        <ContactLink type="phone" />
        <ContactLink type="email" />
        <a href="/privacy/">Privacy Policy</a>
      </div>
    </div>
  </footer>

  <div class="mobile-bar">
    <a
      :href="links.phone"
      :class="{ pending: !links.phone }"
    >Call</a>
    <a
      :href="links.whatsapp"
      :class="{ pending: !links.whatsapp }"
    >WhatsApp</a>
    <a
      class="quote"
      href="/quote/"
    >Quote</a>
  </div>
</template>
