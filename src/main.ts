import { createApp, type Component } from 'vue';
import App from './App.vue';
import Home from './pages/Home.vue';
import Services from './pages/Services.vue';
import Quote from './pages/Quote.vue';
import About from './pages/About.vue';
import Contact from './pages/Contact.vue';
import Privacy from './pages/Privacy.vue';
import './styles/main.css';

const pages: Record<string, Component> = {
  home: Home,
  services: Services,
  quote: Quote,
  about: About,
  contact: Contact,
  privacy: Privacy,
};

const key = document.body.dataset.page ?? 'home';
createApp(App, { page: pages[key] ?? Home, current: key }).mount('#app');
