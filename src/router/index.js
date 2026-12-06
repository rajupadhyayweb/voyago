
import { createRouter, createWebHistory } from 'vue-router'

import MainLayout from '../layouts/MainLayout.vue'

import Home from '../pages/public/Home.vue'
import Explore from '../pages/public/Explore.vue'
import DestinationDetails from '../pages/public/DestinationDetails.vue'
import Booking from '../pages/public/Booking.vue'

import Login from '../pages/auth/Login.vue'
import Signup from '../pages/auth/Signup.vue'

import Dashboard from '../pages/user/Dashboard.vue'
import Profile from '../pages/user/Profile.vue'

import MyBookings from '../pages/user/MyBookings.vue'

const routes = [
  {
    path: '/',
    component: MainLayout,
    children: [
      { path: '', name: 'Home', component: Home },
      { path: 'explore', name: 'Explore', component: Explore },
      { path: 'destinations/:id', name: 'DestinationDetails', component: DestinationDetails },
      { path: 'booking/:id', name: 'Booking', component: Booking }
    ]
  },
  { path: '/login', name: 'Login', component: Login },
  { path: '/signup', name: 'Signup', component: Signup },
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: Dashboard,
    meta: { requiresAuth: true }
  },
  {
    path: '/profile',
    name: 'Profile',
    component: Profile,
    meta: { requiresAuth: true }
  },
  {
  path: '/my-bookings',
  name: 'MyBookings',
  component: MyBookings,
  meta: { requiresAuth: true }
}
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  }
})

router.beforeEach((to, from, next) => {
  const isLoggedIn =
    localStorage.getItem('voyagoLoggedIn') === 'true'

  if (to.meta.requiresAuth && !isLoggedIn) {
    next('/login')
  } else if (
    (to.path === '/login' || to.path === '/signup') &&
    isLoggedIn
  ) {
    next('/dashboard')
  } else {
    next()
  }
})

export default router
