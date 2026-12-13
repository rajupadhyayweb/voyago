
<template>
  <div v-if="destination" class="details-page">

    <!-- HERO -->
    <section class="destination-hero">
      <img :src="destination.image" :alt="destination.name" />

      <div class="hero-overlay"></div>

      <div class="hero-content">
        <RouterLink to="/explore" class="back-link">
          ← Back to destinations
        </RouterLink>

        <div class="hero-location">
          <MapPin :size="16" />
          {{ destination.country }}
        </div>

        <h1>{{ destination.name }}</h1>

        <p>{{ destination.description }}</p>

        <div class="hero-rating">
          <Star :size="17" fill="currentColor" />
          {{ destination.rating }} Rating
          <span>•</span>
          {{ destination.duration }}
        </div>
      </div>
    </section>

    <!-- MAIN CONTENT -->
    <section class="details-container">

      <div class="main-content">

        <!-- OVERVIEW -->
        <section class="content-section">
          <span class="eyebrow">DESTINATION OVERVIEW</span>
          <h2>Discover {{ destination.name }}</h2>
          <p class="overview-text">{{ details.overview }}</p>
        </section>

        <!-- GALLERY -->
        <section class="content-section">
          <span class="eyebrow">EXPLORE THE BEAUTY</span>
          <h2>Photo Gallery</h2>

          <div class="gallery">
            <img
              v-for="(photo, index) in details.gallery"
              :key="index"
              :src="photo"
              :alt="destination.name + ' view ' + (index + 1)"
              loading="lazy"
            />
          </div>
        </section>

        <!-- HIGHLIGHTS -->
        <section class="content-section">
          <span class="eyebrow">EXPERIENCE MORE</span>
          <h2>Trip Highlights</h2>

          <div class="highlights-grid">
            <div
              v-for="highlight in details.highlights"
              :key="highlight"
              class="highlight-item"
            >
              <span class="check-icon">
                <Check :size="17" />
              </span>
              {{ highlight }}
            </div>
          </div>
        </section>

        <!-- ITINERARY -->
        <section class="content-section itinerary-section">
          <span class="eyebrow">YOUR JOURNEY</span>
          <h2>Travel Itinerary</h2>
          <p class="section-description">
            Explore what your journey could look like.
          </p>

          <div class="timeline">
            <div
              v-for="item in details.itinerary"
              :key="item.day"
              class="timeline-item"
            >
              <div class="timeline-marker"></div>

              <div class="timeline-content">
                <span>{{ item.day }}</span>
                <h3>{{ item.title }}</h3>
                <p>{{ item.description }}</p>
              </div>
            </div>
          </div>
        </section>

      </div>

      <!-- BOOKING CARD -->
      <aside class="booking-card">
        <div class="booking-card-top">
          <span class="eyebrow">YOUR NEXT ADVENTURE</span>
          <h3>Plan your trip</h3>
          <p>Start planning your next unforgettable experience.</p>
        </div>

        <div class="booking-price">
          <span>Starting from</span>
          <strong>{{ formatPrice(destination.price) }}</strong>
          <small>per person</small>
        </div>

        <div class="booking-info">
          <div>
            <Clock :size="18" />
            <span>{{ destination.duration }}</span>
          </div>

          <div>
            <Star :size="18" />
            <span>{{ destination.rating }} / 5 guest rating</span>
          </div>

          <div>
            <MapPin :size="18" />
            <span>{{ destination.country }}</span>
          </div>
        </div>

      <!--  <button class="booking-btn" @click="goToExplore">
          Explore more trips
          <ArrowRight :size="18" />
        </button> -->
        <button class="book-button" @click="goToBooking">
  Book This Trip →
</button>

        <p class="booking-note">
          Demo package prices. Final pricing and availability
          will be confirmed before booking.
        </p>
      </aside>

    </section>
  </div>

  <!-- NOT FOUND -->
  <div v-else class="not-found">
    <h1>Destination not found</h1>
    <p>The destination you are looking for does not exist.</p>
    <RouterLink to="/explore">Explore destinations</RouterLink>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import {
  MapPin,
  Star,
  Clock,
  Check,
  ArrowRight
} from 'lucide-vue-next'

import { destinations } from '../../data/destinations'
import { getDestinationDetails } from '../../data/destinationDetails'
const route = useRoute()
const router = useRouter()

const destination = computed(() =>
  destinations.find(
    (item) => item.id === Number(route.params.id)
  )
)

const details = computed(() =>
  destination.value
    ? getDestinationDetails(destination.value.id)
    : null
)

function formatPrice(price) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(price)
}

function goToExplore() {
  router.push('/explore')
}

function goToBooking() {
  router.push({
    name: 'Booking',
    params: {
      id: destination.value.id
    }
  })
}
</script>
