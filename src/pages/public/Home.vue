
<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import {
  Search, MapPin, CalendarDays, ChevronDown,
  ArrowRight, Star, ShieldCheck, Headphones,
  Globe2, Play
} from 'lucide-vue-next'
import { destinations } from '../../data/destinations'

const router = useRouter()

const destination = ref('')
const travelDate = ref('')
const budget = ref('')
const suggestionsOpen = ref(false)
const isSearchSticky = ref(false)

const matchingDestinations = computed(() => {
  if (!destination.value.trim()) return destinations.slice(0, 5)

  return destinations.filter(item =>
    `${item.name} ${item.country}`
      .toLowerCase()
      .includes(destination.value.toLowerCase())
  ).slice(0, 5)
})

const featuredDestinations = computed(() => destinations.slice(0, 3))

function handleScroll() {
  isSearchSticky.value = window.scrollY >= 200
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
  handleScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})

function chooseDestination(item) {
  destination.value = item.name
  suggestionsOpen.value = false
}

function searchTrips() {
  router.push({
    path: '/packages',
    query: {
      destination: destination.value.trim(),
      date: travelDate.value,
      budget: budget.value
    }
  })
}

function formatPrice(price) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(price)
}
</script>

<template>
  <main class="voyago-home">

    <!-- HERO -->
    <section class="hero" id="home">
      <div class="hero-image"></div>
      <div class="hero-overlay"></div>

      <div class="hero-content">
        <div class="hero-eyebrow">
          <span></span>
          YOUR NEXT ADVENTURE STARTS HERE
        </div>

        <h1>VOYAGO</h1>

        <p class="hero-description">
          Discover extraordinary places and create
          <br class="desktop-break" />
          unforgettable memories around the world.
        </p>

        <RouterLink to="/explore" class="hero-button">
          Explore Destinations
          <ArrowRight :size="17" />
        </RouterLink>

        <div class="hero-bottom-note">
          <Play :size="14" fill="currentColor" />
          Explore the world, your way
        </div>
      </div>

      <!-- SEARCH PANEL -->
      <form
        class="search-panel"
        :class="{ 'is-sticky': isSearchSticky }"
        @submit.prevent="searchTrips"
      >

        <div class="search-field destination-field">
          <label>Where do you want to go?</label>

          <div class="field-control">
            <MapPin :size="18" />

            <input
              v-model="destination"
              type="text"
              placeholder="Search destination"
              autocomplete="off"
              @focus="suggestionsOpen = true"
              @input="suggestionsOpen = true"
              @blur="suggestionsOpen = false"
            />

            <ChevronDown :size="16" />
          </div>

          <div
            v-if="suggestionsOpen && matchingDestinations.length"
            class="suggestions"
          >
            <button
              v-for="item in matchingDestinations"
              :key="item.id"
              type="button"
              @mousedown.prevent="chooseDestination(item)"
            >
              <MapPin :size="15" />
              <span>{{ item.name }}, {{ item.country }}</span>
            </button>
          </div>
        </div>

        <div class="search-field">
          <label>When are you travelling?</label>

          <div class="field-control">
            <CalendarDays :size="18" />

            <input
              v-model="travelDate"
              type="date"
              :min="new Date().toISOString().split('T')[0]"
            />
          </div>
        </div>

        <div class="search-field">
          <label>Your budget</label>

          <div class="field-control">
            <Globe2 :size="18" />

            <select v-model="budget">
              <option value="">Any budget</option>
              <option value="50000">Under ₹50,000</option>
              <option value="100000">Under ₹1,00,000</option>
              <option value="150000">Under ₹1,50,000</option>
              <option value="200000">Under ₹2,00,000</option>
            </select>

            <ChevronDown :size="16" />
          </div>
        </div>

        <button type="submit" class="search-button">
          <Search :size="18" />
          Search
        </button>
      </form>

      <div class="hero-scroll">
        <span></span>
        SCROLL TO DISCOVER
      </div>
    </section>

    <!-- ABOUT -->
    <section class="intro-section" id="about">
      <div class="intro-copy">
        <span class="section-label">ABOUT VOYAGO</span>

        <h2>Your Journey,<br />Our Passion.</h2>

        <p>
          We believe travel is more than reaching a destination.
          It is about discovering new cultures, meeting new people
          and collecting memories that last a lifetime.
        </p>

        <p>
          From peaceful beaches to breathtaking mountains,
          let us help you find the journey that feels right for you.
        </p>

        <a href="#about" class="text-link">
          Discover our story
          <ArrowRight :size="17" />
        </a>
      </div>

      <div class="intro-visual">
        <img
          src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1100&q=85"
          alt="Beautiful mountain landscape"
        />

        <div class="image-caption">
          <span>FIND YOUR NEXT ESCAPE</span>
          <strong>The world is waiting.</strong>
        </div>

        <div class="floating-stat">
          <strong>20+</strong>
          <span>Beautiful places<br />to explore</span>
        </div>
      </div>
    </section>

    <!-- DESTINATIONS -->
    <section class="destinations-section">
      <div class="section-heading">
        <div>
          <span class="section-label">HANDPICKED FOR YOU</span>
          <h2>Explore the world</h2>
          <p>Find inspiration for your next unforgettable escape.</p>
        </div>

        <RouterLink to="/explore" class="view-all">
          View all destinations
          <ArrowRight :size="17" />
        </RouterLink>
      </div>

      <div class="destination-grid">
        <RouterLink
          v-for="(item, index) in featuredDestinations"
          :key="item.id"
          :to="`/destinations/${item.id}`"
          class="destination-card"
        >
          <div class="destination-image">
            <img :src="item.image" :alt="item.name" />

            <span class="destination-number">
              0{{ index + 1 }}
            </span>

            <span class="destination-rating">
              <Star :size="13" fill="currentColor" />
              {{ item.rating }}
            </span>
          </div>

          <div class="destination-info">
            <span>{{ item.country }} · {{ item.duration }}</span>
            <h3>{{ item.name }}</h3>

            <div class="destination-price">
              Starting from
              <strong>{{ formatPrice(item.price) }}</strong>
            </div>
          </div>
        </RouterLink>
      </div>
    </section>

    <!-- BENEFITS -->
    <section class="benefits-section">
      <div class="benefits-heading">
        <span class="section-label">THE VOYAGO DIFFERENCE</span>
        <h2>Travel with confidence.</h2>
      </div>

      <div class="benefits-grid">
        <div class="benefit-item">
          <span class="benefit-icon">
            <Globe2 :size="23" />
          </span>
          <h3>Curated experiences</h3>
          <p>
            Discover handpicked destinations and memorable journeys.
          </p>
        </div>

        <div class="benefit-item">
          <span class="benefit-icon">
            <ShieldCheck :size="23" />
          </span>
          <h3>Travel with confidence</h3>
          <p>
            Clear trip details and a simple booking experience.
          </p>
        </div>

        <div class="benefit-item">
          <span class="benefit-icon">
            <Headphones :size="23" />
          </span>
          <h3>Here to help</h3>
          <p>
            Get assistance whenever you need help planning your trip.
          </p>
        </div>
      </div>
    </section>

    <!-- FINAL CTA -->
    <section class="final-cta" id="contact">
      <div>
        <span>YOUR NEXT CHAPTER BEGINS HERE</span>
        <h2>Somewhere new is calling.</h2>
        <p>Make your next trip the one you will always remember.</p>
      </div>

      <RouterLink to="/explore" class="cta-button">
        Start exploring
        <ArrowRight :size="18" />
      </RouterLink>
    </section>

  </main>
</template>
