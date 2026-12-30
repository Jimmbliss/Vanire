<script setup lang="ts">
import CtaBanner from '../components/CtaBanner.vue';
import { services } from '../site';
</script>

<template>
  <section class="section">
    <div class="wrap">
      <h1>Moving and delivery services</h1>
      <p class="lead">
        For homes and businesses in Barking and East London. Bookings open soon.
      </p>
      <div class="cards">
        <article
          v-for="service in services"
          :key="service.name"
          class="card"
        >
          <h2 class="h3">
            {{ service.name }}
          </h2>
          <p>{{ service.text }}</p>
        </article>
      </div>
    </div>
  </section>
  <CtaBanner />
</template>
