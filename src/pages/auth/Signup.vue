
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

<style scoped>
.signup-page {
  min-height: 100vh;
  background: #f5f7fb;
  display: grid;
  place-items: center;
  padding: 35px 20px;
  font-family: Arial, sans-serif;
  position: relative;
}

.back-home {
  position: absolute;
  top: 25px;
  left: 30px;
  color: #687386;
  text-decoration: none;
}

.signup-card {
  width: 100%;
  max-width: 460px;
  background: white;
  padding: 40px;
  border-radius: 18px;
  box-shadow: 0 15px 45px rgba(20,33,61,.08);
}

.brand {
  font-size: 25px;
  font-weight: 900;
  color: #14213d;
  margin-bottom: 28px;
}

.brand span {
  color: #e76f51;
}

h1 {
  color: #14213d;
  font-size: 27px;
  margin-bottom: 8px;
}

.subtitle {
  color: #8490a0;
  margin-bottom: 28px;
}

label {
  display: block;
  margin: 18px 0 8px;
  font-size: 13px;
  font-weight: 700;
  color: #344054;
}

input {
  width: 100%;
  padding: 14px;
  border: 1px solid #e0e5ed;
  border-radius: 9px;
  outline: none;
}

input:focus {
  border-color: #e76f51;
}

form button {
  width: 100%;
  padding: 15px;
  margin-top: 25px;
  background: #e76f51;
  color: white;
  border: none;
  border-radius: 9px;
  font-weight: 700;
  cursor: pointer;
}

.error, .success {
  font-size: 13px;
  margin-top: 15px;
}

.error { color: #dc3545; }
.success { color: #159957; }

.switch-text {
  text-align: center;
  margin-top: 25px;
  font-size: 14px;
  color: #8490a0;
}

.switch-text a {
  color: #e76f51;
  font-weight: 700;
  text-decoration: none;
}

@media(max-width: 500px) {
  .signup-card { padding: 28px 22px; }
}
</style>
