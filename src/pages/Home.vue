<script setup lang="ts">
import ContactLink from '../components/ContactLink.vue';
import CtaBanner from '../components/CtaBanner.vue';
import { areas, faqs, services, steps } from '../site';
</script>

<template>
  <section class="hero">
    <div class="wrap hero-grid">
      <div>
        <h1>Man and van in Barking and East London</h1>
        <p class="lead">
          Small moves, furniture collections and local deliveries for homes and businesses.
        </p>
        <div class="actions">
          <a
            class="button"
            href="/quote/"
          >Get a quote</a>
          <ContactLink
            type="whatsapp"
            class="button outline"
          />
        </div>
        <p class="small">
          Launching soon
        </p>
      </div>
      <aside class="hero-panel">
        <h2>For your quote, have ready</h2>
        <ul>
          <li>Pick-up and drop-off postcodes</li>
          <li>The date you need</li>
          <li>Items or parcel size, with photos</li>
          <li>Floor and lift access</li>
        </ul>
      </aside>
    </div>
  </section>

  <section class="section">
    <div class="wrap">
      <h2>Services</h2>
      <div class="cards">
        <article
          v-for="service in services"
          :key="service.name"
          class="card"
        >
          <h3>{{ service.name }}</h3>
          <p>{{ service.text }}</p>
        </article>
      </div>
    </div>
  </section>

  <section class="section tint">
    <div class="wrap">
      <h2>How it works</h2>
      <ol class="cards steps">
        <li
          v-for="step in steps"
          :key="step.title"
          class="card"
        >
          <h3>{{ step.title }}</h3>
          <p>{{ step.text }}</p>
        </li>
      </ol>
    </div>
  </section>

  <section class="section">
    <div class="wrap">
      <h2>Areas we cover</h2>
      <ul class="chips">
        <li
          v-for="area in areas"
          :key="area"
        >
          {{ area }}
        </li>
      </ul>
      <p>Not sure if you're covered? Send us both postcodes.</p>
    </div>
  </section>

  <section class="section dark">
    <div class="wrap">
      <h2>Need an extra delivery driver?</h2>
      <p>Freelance delivery support for shops and local businesses, for one-off drops or regular runs.</p>
      <a
        class="button"
        href="/contact/"
      >Ask about business deliveries</a>
    </div>
  </section>

  <section class="section">
    <div class="wrap narrow">
      <h2>FAQs</h2>
      <details
        v-for="faq in faqs"
        :key="faq.q"
      >
        <summary>{{ faq.q }}</summary>
        <p>{{ faq.a }}</p>
      </details>
    </div>
  </section>

  <CtaBanner />
</template>
