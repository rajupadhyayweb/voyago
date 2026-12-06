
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

<style scoped>
.details-page {
  color: #17243c;
  background: #f8fafc;
}

/* HERO */
.destination-hero {
  height: 490px;
  position: relative;
  display: flex;
  align-items: end;
  padding: 65px 8%;
  color: white;
  overflow: hidden;
}

.destination-hero > img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.hero-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    90deg,
    rgba(9, 20, 40, 0.85),
    rgba(9, 20, 40, 0.15)
  );
}

.hero-content {
  position: relative;
  max-width: 800px;
}

.back-link {
  display: inline-block;
  color: #dbeafe;
  text-decoration: none;
  margin-bottom: 35px;
  font-size: 14px;
}

.hero-location,
.hero-rating {
  display: flex;
  align-items: center;
  gap: 9px;
  font-size: 13px;
}

.hero-location {
  color: #bfdbfe;
}

.hero-content h1 {
  font-size: clamp(42px, 7vw, 68px);
  letter-spacing: -2px;
  margin: 12px 0;
}

.hero-content > p {
  color: #e2e8f0;
  line-height: 1.7;
  max-width: 570px;
}

.hero-rating {
  margin-top: 23px;
  color: #fbbf24;
  font-weight: 700;
}

/* MAIN */
.details-container {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 330px;
  align-items: start;
  gap: 45px;
  max-width: 1400px;
  padding: 70px 8%;
  margin: auto;
}

.content-section {
  margin-bottom: 65px;
}

.eyebrow {
  color: #2563eb;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 1.8px;
}

.content-section h2 {
  font-size: 30px;
  margin: 12px 0 18px;
}

.overview-text,
.section-description {
  color: #64748b;
  line-height: 1.9;
  font-size: 15px;
}

/* GALLERY */
.gallery {
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-template-rows: 190px 190px;
  gap: 13px;
}

.gallery img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 12px;
}

.gallery img:first-child {
  grid-row: span 2;
}

/* HIGHLIGHTS */
.highlights-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.highlight-item {
  display: flex;
  align-items: flex-start;
  gap: 11px;
  color: #475569;
  font-size: 14px;
  line-height: 1.6;
}

.check-icon {
  flex-shrink: 0;
  display: grid;
  place-items: center;
  width: 25px;
  height: 25px;
  border-radius: 50%;
  background: #dbeafe;
  color: #2563eb;
}

/* ITINERARY */
.timeline {
  margin-top: 30px;
}

.timeline-item {
  position: relative;
  display: flex;
  gap: 20px;
  padding-bottom: 30px;
}

.timeline-item:not(:last-child)::before {
  position: absolute;
  content: '';
  left: 7px;
  top: 17px;
  bottom: 0;
  width: 2px;
  background: #dbeafe;
}

.timeline-marker {
  position: relative;
  z-index: 1;
  flex-shrink: 0;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: #2563eb;
  border: 4px solid #dbeafe;
}

.timeline-content span {
  color: #2563eb;
  font-size: 11px;
  font-weight: 800;
}

.timeline-content h3 {
  margin: 6px 0;
  font-size: 17px;
}

.timeline-content p {
  margin: 0;
  color: #64748b;
  font-size: 13px;
  line-height: 1.7;
}

/* BOOKING CARD */
.booking-card {
  position: sticky;
  top: 25px;
  padding: 25px;
  border: 1px solid #e5eaf1;
  border-radius: 15px;
  background: white;
  box-shadow: 0 10px 35px rgba(15, 23, 42, 0.06);
}

.booking-card-top h3 {
  font-size: 23px;
  margin: 12px 0 8px;
}

.booking-card-top p {
  color: #64748b;
  font-size: 13px;
  line-height: 1.7;
}

.booking-price {
  display: flex;
  flex-direction: column;
  gap: 5px;
  padding: 22px 0;
  margin-top: 15px;
  border-top: 1px solid #edf0f5;
  border-bottom: 1px solid #edf0f5;
}

.booking-price span,
.booking-price small {
  color: #64748b;
  font-size: 12px;
}

.booking-price strong {
  font-size: 30px;
}

.booking-info {
  display: flex;
  flex-direction: column;
  gap: 18px;
  margin: 23px 0;
}

.booking-info div {
  display: flex;
  align-items: center;
  gap: 11px;
  color: #64748b;
  font-size: 13px;
}

.booking-info svg {
  color: #2563eb;
}

.booking-btn {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
  width: 100%;
  padding: 15px;
  border: none;
  border-radius: 9px;
  background: #2563eb;
  color: white;
  font-weight: 700;
  cursor: pointer;
  transition: background 0.2s ease;
}

.booking-btn:hover {
  background: #1d4ed8;
}

.booking-note {
  margin-top: 15px;
  color: #94a3b8;
  font-size: 11px;
  line-height: 1.6;
}

/* NOT FOUND */
.not-found {
  min-height: 60vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 30px;
  text-align: center;
}

.not-found p {
  color: #64748b;
}

.not-found a {
  color: #2563eb;
  font-weight: 700;
}

/* RESPONSIVE */
@media (max-width: 900px) {
  .details-container {
    grid-template-columns: 1fr;
  }

  .booking-card {
    position: static;
  }
}

@media (max-width: 600px) {
  .destination-hero {
    height: 420px;
    padding: 45px 6%;
  }

  .details-container {
    padding: 50px 6%;
  }

  .gallery {
    grid-template-rows: 150px 150px;
  }

  .highlights-grid {
    grid-template-columns: 1fr;
  }

  .content-section h2 {
    font-size: 25px;
  }
}
</style>
