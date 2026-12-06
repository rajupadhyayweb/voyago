
<template>
  <header class="navbar">
    <div class="nav-container">
      <RouterLink to="/" class="logo">
        VOYAGO<span>.</span>
      </RouterLink>

      <nav class="nav-links" :class="{ active: menuOpen }">
        <RouterLink to="/" @click="menuOpen = false">Home</RouterLink>
        <RouterLink to="/explore" @click="menuOpen = false">Explore</RouterLink>
        <a href="/#about" @click="menuOpen = false">About</a>
        <a href="/#contact" @click="menuOpen = false">Contact</a>
      </nav>

      <div class="nav-actions">
        <template v-if="isLoggedIn">
          <div class="profile-wrapper">
            <button class="profile-button" @click="profileOpen = !profileOpen">
              <span class="avatar">{{ userInitial }}</span>
              <span class="user-name">{{ userName }}</span>
              <span class="arrow">⌄</span>
            </button>

            <div v-if="profileOpen" class="profile-menu">
              <div class="profile-info">
                <strong>{{ userName }}</strong>
                <small>{{ userEmail }}</small>
              </div>

              <RouterLink to="/dashboard" @click="profileOpen = false">
                My Dashboard
              </RouterLink>

              <RouterLink to="/profile" @click="profileOpen = false">
                Account Settings
              </RouterLink>

              <button @click="logout">Logout ↗</button>
            </div>
          </div>
        </template>

        <template v-else>
          <RouterLink to="/login" class="login-link">Login</RouterLink>
          <RouterLink to="/signup" class="signup-button">Sign Up</RouterLink>
        </template>

        <button class="menu-toggle" @click="menuOpen = !menuOpen">
          {{ menuOpen ? '✕' : '☰' }}
        </button>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const menuOpen = ref(false)
const profileOpen = ref(false)
const user = ref(null)
const loggedIn = ref(false)

const isLoggedIn = computed(() => loggedIn.value)

const userName = computed(() => user.value?.name || 'Traveller')
const userEmail = computed(() => user.value?.email || '')
const userInitial = computed(() => userName.value.charAt(0).toUpperCase())

function loadUser() {
  try {
    user.value = JSON.parse(localStorage.getItem('voyagoUser') || 'null')
  } catch {
    user.value = null
  }

  loggedIn.value =
    localStorage.getItem('voyagoLoggedIn') === 'true' &&
    !!user.value
}

function logout() {
  localStorage.removeItem('voyagoLoggedIn')
  profileOpen.value = false
  loadUser()
  router.push('/login')
}

onMounted(() => {
  loadUser()
})
</script>

<style scoped>
.navbar {
  height: 78px;
  background: #fff;
  display: flex;
  align-items: center;
  position: sticky;
  top: 0;
  z-index: 1000;
  box-shadow: 0 2px 15px rgba(20, 33, 61, 0.06);
}

.nav-container {
  width: 100%;
  max-width: 1400px;
  margin: auto;
  padding: 0 6%;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.logo {
  font-size: 26px;
  font-weight: 900;
  color: #14213d;
  text-decoration: none;
  letter-spacing: -1px;
}

.logo span {
  color: #e76f51;
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 32px;
}

.nav-links a,
.login-link {
  text-decoration: none;
  color: #465166;
  font-size: 14px;
  font-weight: 600;
  transition: 0.2s;
}

.nav-links a:hover,
.nav-links a.router-link-active,
.login-link:hover {
  color: #e76f51;
}

.nav-actions {
  display: flex;
  align-items: center;
  gap: 22px;
}

.signup-button {
  background: #e76f51;
  color: white;
  text-decoration: none;
  padding: 12px 21px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 700;
}

.signup-button:hover {
  background: #d65d40;
}

.profile-wrapper {
  position: relative;
}

.profile-button {
  display: flex;
  align-items: center;
  gap: 9px;
  border: none;
  background: white;
  cursor: pointer;
  color: #14213d;
  font-weight: 700;
}

.avatar {
  height: 37px;
  width: 37px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  background: #fff0eb;
  color: #e76f51;
  font-weight: 800;
}

.arrow {
  color: #7b8494;
}

.profile-menu {
  position: absolute;
  top: 52px;
  right: 0;
  width: 225px;
  padding: 12px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 10px 35px rgba(20, 33, 61, 0.14);
  border: 1px solid #edf0f4;
}

.profile-info {
  padding: 10px;
  border-bottom: 1px solid #edf0f4;
  display: flex;
  flex-direction: column;
  gap: 5px;
  overflow-wrap: anywhere;
}

.profile-info strong {
  color: #14213d;
}

.profile-info small {
  color: #89909d;
}

.profile-menu a,
.profile-menu button {
  display: block;
  width: 100%;
  padding: 12px 10px;
  text-align: left;
  border: none;
  background: white;
  text-decoration: none;
  color: #465166;
  cursor: pointer;
  font-size: 14px;
  border-radius: 7px;
}

.profile-menu a:hover,
.profile-menu button:hover {
  background: #fff0eb;
  color: #e76f51;
}

.menu-toggle {
  display: none;
  background: none;
  border: none;
  font-size: 24px;
  cursor: pointer;
  color: #14213d;
}

@media (max-width: 850px) {
  .nav-links {
    gap: 16px;
  }
}

@media (max-width: 700px) {
  .navbar {
    height: 70px;
  }

  .nav-container {
    padding: 0 5%;
  }

  .menu-toggle {
    display: block;
  }

  .nav-links {
    display: none;
    position: absolute;
    top: 70px;
    left: 0;
    width: 100%;
    padding: 22px 6%;
    background: white;
    flex-direction: column;
    align-items: flex-start;
    box-shadow: 0 10px 15px rgba(20, 33, 61, 0.07);
  }

  .nav-links.active {
    display: flex;
  }

  .nav-actions {
    gap: 12px;
  }

  .user-name {
    display: none;
  }

  .signup-button {
    padding: 10px 13px;
  }

  .login-link {
    font-size: 13px;
  }
}
</style>
