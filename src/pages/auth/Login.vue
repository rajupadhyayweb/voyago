
<template>
  <div class="auth-page">
    <div class="auth-image">
      <div class="image-content">
        <h1>Voyago.</h1>
        <h2>Explore the world.<br />Create memories.</h2>
        <p>Your next unforgettable journey starts here.</p>
      </div>
      <div class="image-overlay"></div>
    </div>

    <div class="auth-panel">
      <RouterLink to="/" class="back-home">← Back to Home</RouterLink>

      <div class="auth-box">
        <div class="brand">VOYAGO<span>.</span></div>

        <h2>Welcome back!</h2>
        <p class="subtitle">Login to continue your journey.</p>

        <form @submit.prevent="handleLogin">
          <div class="field">
            <label>Email Address</label>
            <input v-model.trim="email" type="email"
              placeholder="you@example.com" required />
          </div>

          <div class="field">
            <label>Password</label>
            <div class="password-input">
              <input v-model="password"
                :type="showPassword ? 'text' : 'password'"
                placeholder="Enter your password" required />
              <button type="button" @click="showPassword = !showPassword">
                {{ showPassword ? 'Hide' : 'Show' }}
              </button>
            </div>
          </div>

          <p v-if="error" class="error">{{ error }}</p>
          <p v-if="success" class="success">{{ success }}</p>
<button class="submit-btn" type="submit">
  Login →
</button>
        </form>

        <p class="switch-text">
          Don't have an account?
          <RouterLink to="/signup">Sign Up</RouterLink>
        </p>
      </div>
    </div>
  </div>
</template>


<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const email = ref('')
const password = ref('')
const showPassword = ref(false)
const error = ref('')

function handleLogin() {
  error.value = ''

  let savedUser

  try {
    savedUser = JSON.parse(localStorage.getItem('voyagoUser') || 'null')
  } catch {
    savedUser = null
  }

  if (!savedUser) {
    error.value = 'Account nahi mila. Pehle Sign Up kariye.'
    return
  }

  if (
    savedUser.email.toLowerCase() !== email.value.toLowerCase() ||
    savedUser.password !== password.value
  ) {
    error.value = 'Email ya password galat hai.'
    return
  }

  localStorage.setItem('voyagoLoggedIn', 'true')

  router.push('/dashboard')
}
</script>
