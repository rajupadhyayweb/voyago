
<template>
  <div class="signup-page">
    <RouterLink to="/" class="back-home">← Back to Home</RouterLink>

    <div class="signup-card">
      <div class="brand">VOYAGO<span>.</span></div>
      <h1>Create your account</h1>
      <p class="subtitle">Join Voyago and start exploring.</p>

      <form @submit.prevent="handleSignup">
        <label>Full Name</label>
        <input v-model.trim="name" type="text"
          placeholder="Enter your name" required />

        <label>Email Address</label>
        <input v-model.trim="email" type="email"
          placeholder="you@example.com" required />

        <label>Password</label>
        <input v-model="password" type="password"
          placeholder="Minimum 6 characters" minlength="6" required />

        <label>Confirm Password</label>
        <input v-model="confirmPassword" type="password"
          placeholder="Confirm your password" required />

        <p v-if="error" class="error">{{ error }}</p>
        <p v-if="success" class="success">{{ success }}</p>

        <button type="submit">Create Account →</button>
      </form>

      <p class="switch-text">
        Already have an account?
        <RouterLink to="/login">Login</RouterLink>
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const name = ref('')
const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const error = ref('')
const success = ref('')

function handleSignup() {
  error.value = ''
  success.value = ''

  if (password.value !== confirmPassword.value) {
    error.value = 'Passwords do not match.'
    return
  }

  const existingUser = JSON.parse(localStorage.getItem('voyagoUser') || 'null')

  if (existingUser && existingUser.email === email.value) {
    error.value = 'This email is already registered.'
    return
  }

  localStorage.setItem('voyagoUser', JSON.stringify({
    name: name.value,
    email: email.value,
    password: password.value
  }))

  success.value = 'Account created! You can now login.'
}
</script>
