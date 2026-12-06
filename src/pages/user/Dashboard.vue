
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

<style scoped>
.dashboard {
  min-height: 100vh;
  background: #f5f7fb;
  font-family: Arial, sans-serif;
}
.topbar {
  background: white;
  padding: 20px 6%;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.logo {
  font-size: 25px;
  font-weight: 900;
  color: #14213d;
  text-decoration: none;
}
.logo span { color: #e76f51; }
.topbar button {
  background: #fff0eb;
  color: #e76f51;
  border: 0;
  padding: 11px 20px;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 700;
}
.content {
  max-width: 1100px;
  margin: auto;
  padding: 50px 25px;
}
.welcome {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 35px;
}
.welcome span, .hero-card span {
  color: #e76f51;
  font-size: 12px;
  letter-spacing: 2px;
  font-weight: 800;
}
.welcome h1 {
  color: #14213d;
  font-size: 34px;
  margin: 12px 0;
}
.welcome p { color: #7b8494; }
.avatar {
  width: 58px;
  height: 58px;
  background: #e76f51;
  color: white;
  display: grid;
  place-items: center;
  border-radius: 50%;
  font-size: 25px;
  font-weight: bold;
}
.hero-card {
  min-height: 290px;
  border-radius: 18px;
  padding: 40px;
  display: flex;
  align-items: center;
  color: white;
  background: linear-gradient(90deg, rgba(12,25,44,.9), rgba(12,25,44,.2)),
    url('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200') center/cover;
}
.hero-card h2 {
  font-size: 38px;
  line-height: 1.2;
  margin: 15px 0 25px;
}
.hero-card a {
  display: inline-block;
  background: #e76f51;
  color: white;
  padding: 13px 20px;
  border-radius: 8px;
  text-decoration: none;
  font-weight: bold;
}
.section-title {
  color: #14213d;
  margin: 40px 0 20px;
}
.action-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}
.action-card {
  background: white;
  padding: 25px;
  border-radius: 14px;
  text-decoration: none;
  color: #14213d;
  box-shadow: 0 5px 20px rgba(20,33,61,.04);
}
.action-card span { font-size: 30px; }
.action-card p { color: #8490a0; }
@media(max-width: 600px) {
  .action-grid { grid-template-columns: 1fr; }
  .welcome h1 { font-size: 26px; }
  .hero-card h2 { font-size: 30px; }
}
</style>
