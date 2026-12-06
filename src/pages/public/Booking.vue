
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


<style scoped>
.booking-page {
  background: #f7f8fc;
  padding: 65px 6%;
  min-height: 80vh;
}

.booking-container {
  max-width: 1150px;
  margin: auto;
}

.booking-heading {
  text-align: center;
  margin-bottom: 42px;
}

.eyebrow, .summary-label {
  color: #e76f51;
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 2px;
}

.booking-heading h1 {
  font-size: clamp(30px, 5vw, 42px);
  margin: 12px 0;
  color: #14213d;
}

.booking-heading p {
  color: #737b8c;
}

.booking-grid {
  display: grid;
  grid-template-columns: 1.4fr 0.8fr;
  gap: 28px;
  align-items: start;
}

.booking-form, .booking-summary, .success-card {
  background: white;
  border-radius: 18px;
  padding: 30px;
  box-shadow: 0 10px 35px rgba(20,33,61,0.06);
}

.booking-form h2 {
  font-size: 20px;
  margin: 0 0 22px;
  color: #14213d;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 18px;
}

.field {
  margin-bottom: 20px;
}

.field label {
  display: block;
  font-size: 13px;
  font-weight: 700;
  margin-bottom: 9px;
  color: #344054;
}

.field input, .field select, .field textarea {
  width: 100%;
  border: 1px solid #e1e5ed;
  border-radius: 9px;
  padding: 13px;
  outline: none;
  background: white;
  color: #14213d;
}

.field input:focus, .field select:focus,
.field textarea:focus {
  border-color: #e76f51;
  box-shadow: 0 0 0 3px rgba(231,111,81,0.1);
}

.field textarea {
  resize: vertical;
}

.divider {
  height: 1px;
  background: #edf0f4;
  margin: 10px 0 28px;
}

.submit-button, .success-card button,
.not-found button {
  width: 100%;
  border: none;
  border-radius: 9px;
  padding: 15px;
  background: #e76f51;
  color: white;
  font-weight: 700;
  cursor: pointer;
  transition: 0.2s;
}

.submit-button:hover, .success-card button:hover,
.not-found button:hover {
  background: #d65d40;
  transform: translateY(-2px);
}

.form-note {
  font-size: 12px;
  color: #89909d;
  text-align: center;
  margin-top: 15px;
}

.booking-summary {
  padding: 0;
  overflow: hidden;
  position: sticky;
  top: 25px;
}

.booking-summary img {
  width: 100%;
  height: 220px;
  object-fit: cover;
}

.summary-content {
  padding: 25px;
}

.summary-content h2 {
  margin: 10px 0 4px;
  font-size: 25px;
}

.location {
  color: #7c8494;
  margin: 0 0 25px;
}

.summary-detail, .price-breakdown > div {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 0;
  border-bottom: 1px solid #edf0f4;
  font-size: 13px;
}

.summary-detail span, .price-breakdown span {
  color: #7c8494;
}

.summary-detail strong, .price-breakdown strong {
  text-align: right;
}

.price-breakdown {
  margin-top: 15px;
}

.total-price {
  margin-top: 20px;
  padding-top: 18px;
  border-top: 1px dashed #d8dce5;
  display: flex;
  justify-content: space-between;
  gap: 12px;
  align-items: center;
}

.total-price span {
  font-weight: 700;
  font-size: 13px;
}

.total-price strong {
  color: #e76f51;
  font-size: 21px;
}

.success-card {
  max-width: 600px;
  margin: 50px auto;
  text-align: center;
  padding: 50px 30px;
}

.success-icon {
  width: 65px;
  height: 65px;
  display: grid;
  place-items: center;
  background: #e4f8ed;
  color: #159957;
  border-radius: 50%;
  margin: auto auto 20px;
  font-size: 32px;
}

.success-card h2 {
  color: #14213d;
}

.success-card p {
  color: #737b8c;
}

.confirmation-number {
  background: #f7f8fc;
  padding: 16px;
  border-radius: 9px;
  margin: 25px 0;
}

.not-found {
  text-align: center;
  padding: 70px 20px;
}

.not-found button {
  max-width: 220px;
  margin-top: 15px;
}

@media (max-width: 800px) {
  .booking-grid {
    grid-template-columns: 1fr;
  }

  .booking-summary {
    position: static;
  }
}

@media (max-width: 550px) {
  .booking-page {
    padding: 40px 5%;
  }

  .booking-form {
    padding: 22px;
  }

  .form-row {
    grid-template-columns: 1fr;
    gap: 0;
  }
}
</style>
