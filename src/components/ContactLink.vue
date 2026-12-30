<script setup lang="ts">
import { computed } from 'vue';
import { links, site } from '../site';

const props = defineProps<{ type: 'phone' | 'whatsapp' | 'email'; label?: string }>();

const fallback = { phone: '[Phone number]', whatsapp: 'WhatsApp [number]', email: '[Email address]' };
const href = computed(() => links[props.type]);
const text = computed(() => {
  if (props.label && href.value) return props.label;
  if (props.type === 'whatsapp') return href.value ? 'WhatsApp us' : fallback.whatsapp;
  return site[props.type] || fallback[props.type];
});
</script>

<template>
  <a
    :href="href"
    :class="{ pending: !href }"
    :title="href ? undefined : 'Added before launch'"
  >{{ text }}</a>
</template>
