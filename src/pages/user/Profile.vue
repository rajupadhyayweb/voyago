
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

<style scoped>
.profile-page {
  min-height: 80vh;
  background: #f5f7fb;
  padding: 55px 6%;
  font-family: Arial, sans-serif;
}

.profile-header {
  max-width: 1100px;
  margin: 0 auto 35px;
}

.back-link {
  color: #e76f51;
  text-decoration: none;
  font-weight: 700;
  font-size: 14px;
}

.profile-header h1 {
  color: #14213d;
  font-size: 32px;
  margin: 25px 0 8px;
}

.profile-header p,
.description {
  color: #8490a0;
}

.profile-layout {
  max-width: 1100px;
  margin: auto;
  display: grid;
  grid-template-columns: 300px 1fr;
  gap: 25px;
  align-items: start;
}

.profile-sidebar,
.profile-form {
  background: white;
  padding: 30px;
  border-radius: 16px;
  box-shadow: 0 8px 25px rgba(20,33,61,.04);
}

.profile-sidebar {
  text-align: center;
}

.avatar {
  width: 85px;
  height: 85px;
  margin: 0 auto 18px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: #fff0eb;
  color: #e76f51;
  font-size: 35px;
  font-weight: 800;
}

.profile-sidebar h2 {
  color: #14213d;
  font-size: 20px;
}

.profile-sidebar p {
  color: #8490a0;
  font-size: 13px;
  overflow-wrap: anywhere;
}

.member-badge {
  display: inline-block;
  background: #e8f6ee;
  color: #159957;
  padding: 8px 13px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 700;
  margin-top: 10px;
}

.profile-form h2 {
  color: #14213d;
  margin-top: 0;
}

.field {
  margin-top: 25px;
}

.field label {
  display: block;
  margin-bottom: 9px;
  color: #344054;
  font-size: 14px;
  font-weight: 700;
}

.field input {
  width: 100%;
  padding: 14px;
  border: 1px solid #e0e5ed;
  border-radius: 9px;
  outline: none;
}

.field input:focus {
  border-color: #e76f51;
}

.profile-form button {
  margin-top: 25px;
  width: 100%;
  padding: 15px;
  border: none;
  border-radius: 9px;
  background: #e76f51;
  color: white;
  font-weight: 700;
  cursor: pointer;
}

.error {
  color: #dc3545;
  font-size: 13px;
}

.success {
  color: #159957;
  font-size: 13px;
}

@media(max-width: 750px) {
  .profile-layout {
    grid-template-columns: 1fr;
  }

  .profile-page {
    padding: 35px 5%;
  }
}
</style>
