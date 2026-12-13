
<template>
  <header
    class="navbar"
    :class="{ 'navbar-home': route.path === '/' }"
  >
    <div class="navbar-inner">

      <!-- Brand -->
      <RouterLink to="/" class="brand" @click="closeMenu">
        <span class="brand-symbol">V</span>
        <span class="brand-name">voyago<span>.</span></span>
      </RouterLink>

      <!-- Desktop Navigation -->
      <nav class="desktop-nav" :class="{ 'nav-open': menuOpen }">
        <RouterLink to="/" class="nav-link" @click="closeMenu">
          Home
        </RouterLink>

        <RouterLink to="/explore" class="nav-link" @click="closeMenu">
          Explore
        </RouterLink>

        <RouterLink to="/about" class="nav-link" @click="closeMenu">
          About
        </RouterLink>

        <RouterLink to="/contact" class="nav-link" @click="closeMenu">
  Contact
</RouterLink>
      </nav>

      <!-- Right Actions -->
      <div class="nav-actions">

        <template v-if="isLoggedIn">
          <div class="profile-wrapper">
            <button
              class="profile-trigger"
              @click="profileOpen = !profileOpen"
            >
              <span class="avatar">{{ userInitial }}</span>
              <span class="profile-name">{{ userName }}</span>
              <span class="chevron">⌄</span>
            </button>

            <div v-if="profileOpen" class="profile-dropdown">
              <div class="dropdown-user">
                <span class="avatar large">{{ userInitial }}</span>
                <div>
                  <strong>{{ userName }}</strong>
                  <small>{{ userEmail }}</small>
                </div>
              </div>

              <div class="dropdown-divider"></div>

              <RouterLink to="/dashboard" @click="closeMenu">
                <span>▦</span> My Dashboard
              </RouterLink>

              <RouterLink to="/my-bookings" @click="closeMenu">
                <span>✈</span> My Bookings
              </RouterLink>

              <RouterLink to="/profile" @click="closeMenu">
                <span>⚙</span> Account Settings
              </RouterLink>

              <button class="logout-button" @click="logout">
                <span>↗</span> Logout
              </button>
            </div>
          </div>
        </template>

        <template v-else>
          <RouterLink to="/login" class="login-button">
            Log in
          </RouterLink>

          <RouterLink to="/signup" class="get-started">
            Get Started
            <span>↗</span>
          </RouterLink>
        </template>

        <!-- Mobile Toggle -->
        <button
          class="mobile-toggle"
          @click="menuOpen = !menuOpen"
          :aria-expanded="menuOpen"
          aria-label="Toggle navigation"
        >
          <span :class="{ rotate: menuOpen }"></span>
          <span :class="{ hide: menuOpen }"></span>
        </button>

      </div>
    </div>
  </header>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRouter, useRoute, RouterLink } from 'vue-router'

const router = useRouter()
const route = useRoute()

const menuOpen = ref(false)
const profileOpen = ref(false)
const user = ref(null)
const loggedIn = ref(false)

const isLoggedIn = computed(() => loggedIn.value)

const userName = computed(() =>
  user.value?.name || 'Traveller'
)

const userEmail = computed(() =>
  user.value?.email || ''
)

const userInitial = computed(() =>
  userName.value.charAt(0).toUpperCase()
)

function loadUser() {
  try {
    user.value = JSON.parse(
      localStorage.getItem('voyagoUser') || 'null'
    )
  } catch {
    user.value = null
  }

  loggedIn.value =
    localStorage.getItem('voyagoLoggedIn') === 'true' &&
    !!user.value
}

function closeMenu() {
  menuOpen.value = false
  profileOpen.value = false
}

function logout() {
  localStorage.removeItem('voyagoLoggedIn')
  user.value = null
  loggedIn.value = false
  closeMenu()
  router.push('/login')
}

function handleOutsideClick(event) {
  if (!event.target.closest('.profile-wrapper')) {
    profileOpen.value = false
  }
}

onMounted(() => {
  loadUser()
  window.addEventListener('storage', loadUser)
  document.addEventListener('click', handleOutsideClick)
})

onUnmounted(() => {
  window.removeEventListener('storage', loadUser)
  document.removeEventListener('click', handleOutsideClick)
})
</script>
