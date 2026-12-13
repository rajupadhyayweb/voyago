
<template>
  <div class="dashboard">
    <header class="topbar">
      <RouterLink to="/" class="logo">VOYAGO<span>.</span></RouterLink>
      <button @click="logout">Logout ↗</button>
      <RouterLink to="/my-bookings" class="dashboard-action">
  <span>✈</span>
  <div>
    <strong>My Bookings</strong>
    <small>View your travel reservations</small>
  </div>
  <span>→</span>
</RouterLink>
    </header>

    <main class="content">
      <div class="welcome">
        <div>
          <span>YOUR TRAVEL SPACE</span>
          <h1>Welcome, {{ userName }}!</h1>
          <p>Ready to discover your next destination?</p>
        </div>
        <div class="avatar">{{ userName.charAt(0).toUpperCase() }}</div>
      </div>

      <section class="hero-card">
        <div>
          <span>EXPLORE THE WORLD</span>
          <h2>Your next adventure<br />is waiting.</h2>
          <RouterLink to="/explore">Explore Destinations →</RouterLink>
        </div>
      </section>

      <h2 class="section-title">Quick Actions</h2>

      <div class="action-grid">
        <RouterLink to="/explore" class="action-card">
          <span>🌍</span>
          <h3>Explore Places</h3>
          <p>Find your next destination.</p>
        </RouterLink>

        <RouterLink to="/" class="action-card">
          <span>🏠</span>
          <h3>Home Page</h3>
          <p>Visit the Voyago homepage.</p>
        </RouterLink>
      </div>
    </main>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const user = JSON.parse(localStorage.getItem('voyagoUser') || 'null')
const userName = computed(() => user?.name || 'Traveller')

function logout() {
  localStorage.removeItem('voyagoLoggedIn')
  router.push('/login')
}
</script>
