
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

<style scoped>
.bookings-page {
  min-height: 85vh;
  background: #f5f7fb;
  padding: 55px 6%;
  font-family: Arial, sans-serif;
}

.page-header,
.stats,
.booking-section {
  max-width: 1150px;
  margin-left: auto;
  margin-right: auto;
}

.page-header a {
  color: #e76f51;
  text-decoration: none;
  font-weight: 700;
}

.page-header h1 {
  color: #14213d;
  font-size: 34px;
  margin: 25px 0 8px;
}

.page-header p,
.section-heading p {
  color: #8490a0;
}

.stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  margin-top: 35px;
}

.stat-card {
  background: white;
  padding: 23px;
  border-radius: 13px;
  box-shadow: 0 5px 20px rgba(20,33,61,.04);
}

.stat-card span {
  color: #8490a0;
  font-size: 14px;
}

.stat-card h2 {
  color: #14213d;
  font-size: 30px;
  margin-bottom: 0;
}

.booking-section {
  margin-top: 45px;
}

.section-heading {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 15px;
  margin-bottom: 22px;
}

.section-heading h2 {
  color: #14213d;
  margin-bottom: 7px;
}

.explore-btn {
  display: inline-block;
  background: #e76f51;
  color: white;
  text-decoration: none;
  padding: 13px 20px;
  border-radius: 8px;
  font-weight: 700;
  font-size: 14px;
}

.booking-list {
  display: grid;
  gap: 20px;
}

.booking-card {
  background: white;
  padding: 18px;
  border-radius: 14px;
  display: grid;
  grid-template-columns: 190px 1fr auto;
  gap: 22px;
  align-items: center;
  box-shadow: 0 5px 20px rgba(20,33,61,.04);
}

.booking-image img {
  width: 100%;
  height: 160px;
  object-fit: cover;
  border-radius: 10px;
}

.booking-label {
  color: #e76f51;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 1px;
}

.booking-info h3 {
  color: #14213d;
  font-size: 22px;
  margin: 8px 0 3px;
}

.booking-info > p {
  color: #8490a0;
  margin-top: 0;
}

.booking-details {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 15px;
  margin-top: 20px;
}

.booking-details div {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.booking-details small {
  color: #8490a0;
}

.booking-details strong {
  color: #14213d;
  font-size: 13px;
  overflow-wrap: anywhere;
}

.status-badge {
  background: #e8f6ee;
  color: #159957;
  padding: 8px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 700;
  white-space: nowrap;
}

.empty-state {
  background: white;
  border-radius: 15px;
  text-align: center;
  padding: 65px 20px;
}

.empty-icon {
  font-size: 48px;
}

.empty-state h2 {
  color: #14213d;
}

.empty-state p {
  color: #8490a0;
  margin-bottom: 25px;
}

@media(max-width: 800px) {
  .booking-card {
    grid-template-columns: 130px 1fr;
  }

  .booking-status {
    grid-column: 2;
  }
}

@media(max-width: 600px) {
  .bookings-page {
    padding: 35px 5%;
  }

  .stats {
    grid-template-columns: 1fr;
  }

  .section-heading {
    align-items: flex-start;
    flex-direction: column;
  }

  .booking-card {
    grid-template-columns: 1fr;
  }

  .booking-image img {
    height: 190px;
  }

  .booking-status {
    grid-column: auto;
  }
}
</style>
