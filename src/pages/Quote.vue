<script setup lang="ts">
import { services } from '../site';

// Bookings are off until launch. Sending also needs a server endpoint.
const bookingsOpen = false;
</script>

<template>
  <section class="section">
    <div class="wrap narrow">
      <h1>Get a quote</h1>
      <p class="notice">
        <strong>Launching soon.</strong> Online requests aren't open yet. This is what we'll ask for.
      </p>
      <form @submit.prevent>
        <fieldset :disabled="!bookingsOpen">
          <label>Name<input
            name="name"
            autocomplete="name"
          ></label>
          <label>Phone<input
            name="phone"
            type="tel"
            autocomplete="tel"
          ></label>
          <label class="full">Service type
            <select name="service">
              <option value="">Choose a service</option>
              <option
                v-for="service in services"
                :key="service.name"
              >{{ service.name }}</option>
            </select>
          </label>
          <label>Pick-up postcode<input name="pickup"></label>
          <label>Drop-off postcode<input name="dropoff"></label>
          <label class="full">Date<input
            name="date"
            type="date"
          ></label>
          <label class="full">Items or parcel size<textarea
            name="items"
            rows="4"
          /></label>
          <label class="full">Photos<input
            name="photos"
            type="file"
            accept="image/*"
            multiple
          ></label>
          <label>Floor<input
            name="floor"
            placeholder="e.g. Ground, 2nd"
          ></label>
          <label>Lift access
            <select name="lift">
              <option value="">Choose</option>
              <option>Yes</option>
              <option>No</option>
              <option>Not needed</option>
            </select>
          </label>
          <button
            class="button full"
            type="submit"
          >
            {{ bookingsOpen ? 'Send request' : 'Launching soon' }}
          </button>
        </fieldset>
      </form>
    </div>
  </section>
</template>
