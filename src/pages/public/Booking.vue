
<template>
  <section class="booking-page">
    <div class="booking-container">
      <div class="booking-heading">
        <span class="eyebrow">YOUR JOURNEY STARTS HERE</span>
        <h1>Complete Your Booking</h1>
        <p>Just a few details before your next adventure.</p>
      </div>

      <div v-if="confirmed" class="success-card">
        <div class="success-icon">✓</div>
        <h2>Booking Request Submitted!</h2>
        <p>Your demo booking has been created successfully.</p>
        <div class="confirmation-number">
          Booking Reference: <strong>{{ bookingReference }}</strong>
        </div>
        <button @click="goToExplore">Explore More Destinations</button>
      </div>

      <div v-else-if="destination" class="booking-grid">
        <form class="booking-form" @submit.prevent="submitBooking">
          <h2>Traveller Information</h2>

          <div class="form-row">
            <div class="field">
              <label>Full Name</label>
              <input v-model.trim="form.name" type="text"
                placeholder="Enter your full name" required />
            </div>

            <div class="field">
              <label>Email Address</label>
              <input v-model.trim="form.email" type="email"
                placeholder="Enter your email" required />
            </div>
          </div>

          <div class="field">
            <label>Phone Number</label>
            <input v-model.trim="form.phone" type="tel"
              placeholder="Enter your phone number"
              pattern="[0-9]{10}" maxlength="10" required />
          </div>

          <div class="divider"></div>

          <h2>Trip Details</h2>

          <div class="form-row">
            <div class="field">
              <label>Travel Date</label>
              <input v-model="form.travelDate" type="date"
                :min="today" required />
            </div>

            <div class="field">
              <label>Number of Adults</label>
              <select v-model.number="form.adults">
                <option :value="1">1 Adult</option>
                <option :value="2">2 Adults</option>
                <option :value="3">3 Adults</option>
                <option :value="4">4 Adults</option>
                <option :value="5">5 Adults</option>
              </select>
            </div>
          </div>

          <div class="field">
            <label>Number of Children</label>
            <select v-model.number="form.children">
              <option :value="0">No Children</option>
              <option :value="1">1 Child</option>
              <option :value="2">2 Children</option>
              <option :value="3">3 Children</option>
            </select>
          </div>

          <div class="field">
            <label>Special Requests (Optional)</label>
            <textarea v-model.trim="form.message"
              placeholder="Any special requirements?"
              rows="4"></textarea>
          </div>

          <button class="submit-button" type="submit">
            Confirm Booking Request →
          </button>

          <p class="form-note">
            This is a frontend demo. No payment will be collected.
          </p>
        </form>

        <aside class="booking-summary">
          <img :src="destination.image" :alt="destination.name" />

          <div class="summary-content">
            <span class="summary-label">YOUR DESTINATION</span>
            <h2>{{ destination.name }}</h2>
            <p class="location">{{ destination.country }}</p>

            <div class="summary-detail">
              <span>Duration</span>
              <strong>{{ destination.duration }}</strong>
            </div>

            <div class="summary-detail">
              <span>Adults</span>
              <strong>{{ form.adults }}</strong>
            </div>

            <div class="summary-detail">
              <span>Children</span>
              <strong>{{ form.children }}</strong>
            </div>

            <div class="price-breakdown">
              <div>
                <span>Price per person</span>
                <strong>{{ formatPrice(destination.price) }}</strong>
              </div>
              <div>
                <span>Total travellers</span>
                <strong>{{ totalTravellers }}</strong>
              </div>
            </div>

            <div class="total-price">
              <span>Total Estimated Price</span>
              <strong>{{ formatPrice(totalPrice) }}</strong>
            </div>
          </div>
        </aside>
      </div>

      <div v-else class="not-found">
        <h2>Destination Not Found</h2>
        <button @click="goToExplore">Back to Explore</button>
      </div>
    </div>
  </section>
</template>


<script setup>
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { destinations } from '../../data/destinations'

const route = useRoute()
const router = useRouter()

const destination = computed(() =>
  destinations.find(item => item.id === Number(route.params.id))
)

const today = new Date().toISOString().split('T')[0]

const form = ref({
  name: '',
  email: '',
  phone: '',
  travelDate: '',
  adults: 1,
  children: 0,
  message: ''
})

const confirmed = ref(false)
const bookingReference = ref('')

const totalTravellers = computed(() =>
  form.value.adults + form.value.children
)

const totalPrice = computed(() =>
  destination.value
    ? destination.value.price * totalTravellers.value
    : 0
)

function formatPrice(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(amount)
}

function submitBooking() {
  if (!destination.value) return

  if (
    !form.value.name ||
    !form.value.email ||
    !form.value.phone ||
    !form.value.travelDate
  ) {
    return
  }

  bookingReference.value =
    'VYG' + Date.now().toString().slice(-7)

  const newBooking = {
    reference: bookingReference.value,
    destination: destination.value.name,
    country: destination.value.country,
    image: destination.value.image,
    travelDate: form.value.travelDate,
    travellers: totalTravellers.value,
    total: totalPrice.value,
    status: 'Confirmed',
    customerName: form.value.name,
    customerEmail: form.value.email,
    phone: form.value.phone,
    message: form.value.message
  }

  let savedBookings = []

  try {
    savedBookings = JSON.parse(
      localStorage.getItem('voyagoBookings') || '[]'
    )

    if (!Array.isArray(savedBookings)) {
      savedBookings = []
    }
  } catch {
    savedBookings = []
  }

  savedBookings.push(newBooking)

  localStorage.setItem(
    'voyagoBookings',
    JSON.stringify(savedBookings)
  )

  confirmed.value = true
}

function goToExplore() {
  router.push('/explore')
}
</script>
