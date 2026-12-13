
<template>
  <div class="profile-page">
    <header class="profile-header">
      <RouterLink to="/dashboard" class="back-link">← Dashboard</RouterLink>
      <h1>Account Settings</h1>
      <p>Manage your personal information.</p>
    </header>

    <div class="profile-layout">
      <aside class="profile-sidebar">
        <div class="avatar">{{ initial }}</div>
        <h2>{{ form.name || 'Traveller' }}</h2>
        <p>{{ form.email }}</p>
        <span class="member-badge">Voyago Member</span>
      </aside>

      <section class="profile-form">
        <h2>Personal Information</h2>
        <p class="description">Update your account details below.</p>

        <form @submit.prevent="saveProfile">
          <div class="field">
            <label>Full Name</label>
            <input v-model.trim="form.name" type="text"
              placeholder="Enter your name" required />
          </div>

          <div class="field">
            <label>Email Address</label>
            <input v-model.trim="form.email" type="email"
              placeholder="Enter your email" required />
          </div>

          <p v-if="error" class="error">{{ error }}</p>
          <p v-if="success" class="success">{{ success }}</p>

          <button type="submit">Save Changes →</button>
        </form>
      </section>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const savedUser = JSON.parse(
  localStorage.getItem('voyagoUser') || 'null'
)

const form = ref({
  name: savedUser?.name || '',
  email: savedUser?.email || ''
})

const error = ref('')
const success = ref('')

const initial = computed(() =>
  form.value.name.charAt(0).toUpperCase() || 'T'
)

function saveProfile() {
  error.value = ''
  success.value = ''

  const currentUser = JSON.parse(
    localStorage.getItem('voyagoUser') || 'null'
  )

  if (!currentUser) {
    router.push('/login')
    return
  }

  if (!form.value.name || !form.value.email) {
    error.value = 'Please fill all required fields.'
    return
  }

  const updatedUser = {
    ...currentUser,
    name: form.value.name,
    email: form.value.email
  }

  localStorage.setItem('voyagoUser', JSON.stringify(updatedUser))

  success.value = 'Profile updated successfully!'
}
</script>
