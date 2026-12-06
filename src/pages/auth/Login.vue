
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


<style scoped>
.auth-page {
  min-height: 100vh;
  display: grid;
  grid-template-columns: 1fr 1fr;
  background: white;
  font-family: Arial, sans-serif;
}

.auth-image {
  position: relative;
  background: url('https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1200') center/cover;
  display: flex;
  align-items: flex-end;
  padding: 65px;
  color: white;
}

.image-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(transparent, rgba(9,25,45,.85));
}

.image-content {
  position: relative;
  z-index: 1;
}

.image-content h1 {
  font-size: 28px;
  margin-bottom: 70px;
}

.image-content h2 {
  font-size: 42px;
  line-height: 1.2;
}

.image-content p {
  color: #e0e5ec;
}

.auth-panel {
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 45px;
  position: relative;
}

.back-home {
  position: absolute;
  top: 30px;
  left: 45px;
  color: #687386;
  text-decoration: none;
  font-size: 14px;
}

.auth-box {
  max-width: 420px;
  width: 100%;
  margin: auto;
}

.brand {
  color: #14213d;
  font-size: 25px;
  font-weight: 900;
  margin-bottom: 45px;
}

.brand span {
  color: #e76f51;
}

.auth-box h2 {
  font-size: 32px;
  color: #14213d;
  margin-bottom: 10px;
}

.subtitle {
  color: #8490a0;
  margin-bottom: 35px;
}

.field {
  margin-bottom: 22px;
}

.field label {
  display: block;
  font-weight: 700;
  font-size: 14px;
  margin-bottom: 9px;
  color: #344054;
}

.field input {
  width: 100%;
  padding: 15px;
  border: 1px solid #e0e5ed;
  border-radius: 9px;
  outline: none;
}

.field input:focus {
  border-color: #e76f51;
}

.password-input {
  position: relative;
}

.password-input input {
  padding-right: 65px;
}

.password-input button {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  border: none;
  background: none;
  color: #e76f51;
  cursor: pointer;
  font-weight: 700;
}

.submit-btn {
  width: 100%;
  padding: 16px;
  background: #e76f51;
  color: white;
  border: none;
  border-radius: 9px;
  font-weight: 700;
  cursor: pointer;
  margin-top: 10px;
}

.submit-btn:hover {
  background: #d65d40;
}

.switch-text {
  text-align: center;
  color: #8490a0;
  margin-top: 28px;
  font-size: 14px;
}

.switch-text a {
  color: #e76f51;
  font-weight: 700;
  text-decoration: none;
}

.error {
  color: #dc3545;
  font-size: 13px;
}

.success {
  color: #159957;
  font-size: 13px;
}

@media(max-width: 800px) {
  .auth-page {
    grid-template-columns: 1fr;
  }

  .auth-image {
    display: none;
  }

  .auth-panel {
    min-height: 100vh;
    padding: 35px 22px;
  }

  .back-home {
    left: 22px;
  }
}
</style>
