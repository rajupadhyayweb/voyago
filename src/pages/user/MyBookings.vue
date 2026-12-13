
<template>
  <div class="bookings-page">
    <header class="page-header">
      <RouterLink to="/dashboard">← Dashboard</RouterLink>
      <h1>My Bookings</h1>
      <p>Manage and track all your travel bookings.</p>
    </header>

    <section class="stats">
      <div class="stat-card">
        <span>Total Bookings</span>
        <h2>{{ bookings.length }}</h2>
      </div>
      <div class="stat-card">
        <span>Confirmed</span>
        <h2>{{ confirmedCount }}</h2>
      </div>
      <div class="stat-card">
        <span>Upcoming Trips</span>
        <h2>{{ upcomingCount }}</h2>
      </div>
    </section>

    <section class="booking-section">
      <div class="section-heading">
        <div>
          <h2>Your Trips</h2>
          <p>All your reservations in one place.</p>
        </div>
        <RouterLink to="/explore" class="explore-btn">
          + Book a Trip
        </RouterLink>
      </div>

      <div v-if="bookings.length" class="booking-list">
        <article
          v-for="booking in bookings"
          :key="booking.reference"
          class="booking-card"
        >
          <div class="booking-image">
            <img :src="booking.image" :alt="booking.destination" />
          </div>

          <div class="booking-info">
            <span class="booking-label">TRAVEL BOOKING</span>
            <h3>{{ booking.destination }}</h3>
            <p>{{ booking.country }}</p>

            <div class="booking-details">
              <div>
                <small>Booking Reference</small>
                <strong>{{ booking.reference }}</strong>
              </div>
              <div>
                <small>Travel Date</small>
                <strong>{{ booking.travelDate || 'Not selected' }}</strong>
              </div>
              <div>
                <small>Travellers</small>
                <strong>{{ booking.travellers || 1 }} Person(s)</strong>
              </div>
              <div>
                <small>Total Amount</small>
                <strong>₹{{ Number(booking.total || 0).toLocaleString('en-IN') }}</strong>
              </div>
            </div>
          </div>

          <div class="booking-status">
            <span class="status-badge">
              {{ booking.status || 'Confirmed' }}
            </span>
          </div>
        </article>
      </div>

      <div v-else class="empty-state">
        <div class="empty-icon">✈</div>
        <h2>No bookings yet</h2>
        <p>Your travel bookings will appear here after you reserve a trip.</p>
        <RouterLink to="/explore" class="explore-btn">
          Explore Destinations
        </RouterLink>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'

const bookings = ref([])

function loadBookings() {
  try {
    bookings.value = JSON.parse(
      localStorage.getItem('voyagoBookings') || '[]'
    )
  } catch {
    bookings.value = []
  }
}

const confirmedCount = computed(() =>
  bookings.value.filter(
    booking => booking.status === 'Confirmed'
  ).length
)

const upcomingCount = computed(() =>
  bookings.value.filter(booking => {
    if (!booking.travelDate) return false

    const date = new Date(booking.travelDate)
    const today = new Date()
    today.setHours(0, 0, 0, 0)

    return date >= today
  }).length
)

onMounted(loadBookings)
</script>
