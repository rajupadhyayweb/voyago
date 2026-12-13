
<template>
  <div class="explore-page">
    <!-- PAGE HEADER -->
    <section v-if="route.name !== 'Packages'" class="page-header">
      <div class="header-content">
        <span class="eyebrow">FIND YOUR NEXT EXPERIENCE</span>
        <h1>Explore the world.</h1>
        <p>
          Discover extraordinary destinations and find the perfect
          journey for your next adventure.
        </p>

        <div class="search-bar">
          <Search :size="21" />
          <input
            v-model="searchQuery"
            type="search"
            placeholder="Search destinations, countries..."
            aria-label="Search destinations"
          />
          <button
            v-if="searchQuery"
            class="clear-search"
            @click="searchQuery = ''"
            aria-label="Clear search"
          >
            <X :size="18" />
          </button>
        </div>
      </div>
    </section>

    <!-- MAIN CONTENT -->
    <section class="explore-container">
      <div class="results-heading">
        <div>
          <span class="eyebrow">CURATED FOR YOU</span>
          <h2>Explore destinations</h2>
          <p>{{ filteredDestinations.length }} destinations found</p>
        </div>

        <label class="sort-control">
          <ArrowUpDown :size="17" />
          <select v-model="sortBy" aria-label="Sort destinations">
            <option value="recommended">Recommended</option>
            <option value="price-low">Price: Low to high</option>
            <option value="price-high">Price: High to low</option>
            <option value="rating">Top rated</option>
          </select>
        </label>
      </div>

      <div class="explore-layout">
        <!-- FILTER SIDEBAR -->
        <aside class="filter-panel">
          <div class="filter-title">
            <div>
              <SlidersHorizontal :size="19" />
              <h3>Filters</h3>
            </div>
            <button class="reset-btn" @click="clearFilters">
              Clear all
            </button>
          </div>

          <div class="filter-group">
            <h4>Destination type</h4>

            <label
              v-for="category in categories"
              :key="category"
              class="filter-option"
            >
              <input
                v-model="selectedCategory"
                type="radio"
                :value="category"
              />
              <span>{{ category }}</span>
            </label>
          </div>

          <div class="filter-divider"></div>

          <div class="filter-group">
            <h4>Maximum budget</h4>

            <select v-model.number="maxBudget" class="budget-select">
              <option :value="100000">Any budget</option>
              <option :value="25000">Under ₹25,000</option>
              <option :value="40000">Under ₹40,000</option>
              <option :value="60000">Under ₹60,000</option>
              <option :value="80000">Under ₹80,000</option>
            </select>

            <p class="filter-hint">Price per person</p>
          </div>

          <div class="filter-divider"></div>

          <div class="filter-note">
            <span class="note-icon">✦</span>
            <h4>Need inspiration?</h4>
            <p>
              Explore our handpicked destinations for your next
              unforgettable journey.
            </p>
          </div>
        </aside>

        <!-- DESTINATION RESULTS -->
        <div class="results-area">
          <div v-if="filteredDestinations.length" class="destination-grid">
            <article
              v-for="destination in filteredDestinations"
              :key="destination.id"
              class="destination-card"
            >
              <div class="destination-image">
                <img
                  :src="destination.image"
                  :alt="destination.name"
                  loading="lazy"
                />

                <span class="category-tag">
                  {{ destination.category }}
                </span>

                <button
                  class="favorite-btn"
                  :class="{ active: favorites.includes(destination.id) }"
                  @click="toggleFavorite(destination.id)"
                  :aria-label="favorites.includes(destination.id) ? 'Remove from favorites' : 'Add to favorites'"
                >
                  <Heart :size="18" />
                </button>
              </div>

              <div class="destination-info">
                <div class="location">
                  <MapPin :size="15" />
                  {{ destination.country }}
                </div>

                <h3>{{ destination.name }}</h3>
                <p class="description">{{ destination.description }}</p>

                <div class="destination-meta">
                  <span>
                    <Clock :size="15" />
                    {{ destination.duration }}
                  </span>

                  <span class="rating">
                    <Star :size="15" fill="currentColor" />
                    {{ destination.rating }}
                  </span>
                </div>

                <div class="card-footer">
                  <div class="price">
                    <small>Starting from</small>
                    <strong>{{ formatPrice(destination.price) }}</strong>
                    <small>per person</small>
                  </div>

                  <button
                    class="details-btn"
                    @click="openDestination(destination)"
                  >
                    View details
                    <ArrowUpRight :size="16" />
                  </button>
                </div>
              </div>
            </article>
          </div>

          <!-- EMPTY STATE -->
          <div v-else class="empty-state">
            <div class="empty-icon">
              <Search :size="30" />
            </div>
            <h3>No destinations found</h3>
            <p>
              Try changing your search or removing some filters.
            </p>
            <button class="reset-empty-btn" @click="clearFilters">
              Reset filters
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- DESTINATION DETAIL MODAL -->
    <div
      v-if="activeDestination"
      class="modal-backdrop"
      @click.self="activeDestination = null"
    >
      <section
        class="destination-modal"
        role="dialog"
        aria-modal="true"
        :aria-label="activeDestination.name + ' details'"
      >
        <button
          class="modal-close"
          @click="activeDestination = null"
          aria-label="Close details"
        >
          <X :size="20" />
        </button>

        <img
          :src="activeDestination.image"
          :alt="activeDestination.name"
          class="modal-image"
        />

        <div class="modal-content">
          <span class="eyebrow">{{ activeDestination.country }}</span>
          <h2>{{ activeDestination.name }}</h2>
          <p>{{ activeDestination.description }}</p>

          <div class="modal-meta">
            <span><Clock :size="16" /> {{ activeDestination.duration }}</span>
            <span><Star :size="16" /> {{ activeDestination.rating }} rating</span>
          </div>

          <div class="modal-price">
            <span>Starting from</span>
            <strong>{{ formatPrice(activeDestination.price) }}</strong>
            <small>per person · Demo package price</small>
          </div>

          <button
            class="modal-action"
            @click="activeDestination = null"
          >
            Continue exploring
          </button>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup>
import { useRoute, useRouter } from 'vue-router'
import { ref, computed, watch } from 'vue'
import {
  Search,
  SlidersHorizontal,
  ArrowUpDown,
  MapPin,
  Star,
  Clock,
  Heart,
  X,
  ArrowUpRight
} from 'lucide-vue-next'

import { destinations } from '../../data/destinations'
const router = useRouter()
const route = useRoute()
const searchQuery = ref('')
const selectedCategory = ref('All')
const maxBudget = ref(100000)
const sortBy = ref('recommended')
const favorites = ref([])
const activeDestination = ref(null)

function syncSearchFromRoute() {
  const destinationQuery = route.query.destination
  searchQuery.value =
    (Array.isArray(destinationQuery)
      ? destinationQuery[0]
      : destinationQuery) || ''

  const budgetQuery = Number(route.query.budget)
  maxBudget.value =
    Number.isFinite(budgetQuery) && budgetQuery > 0
      ? budgetQuery
      : 100000
}

watch(
  () => [route.query.destination, route.query.budget],
  syncSearchFromRoute,
  { immediate: true }
)

const categories = [
  'All',
  'Beach',
  'Mountain',
  'Adventure',
  'City',
  'Culture'
]

const filteredDestinations = computed(() => {
  let results = [...destinations]

  const query = searchQuery.value.trim().toLowerCase()

  if (query) {
    results = results.filter((destination) => {
      return (
        destination.name.toLowerCase().includes(query) ||
        destination.country.toLowerCase().includes(query) ||
        destination.category.toLowerCase().includes(query)
      )
    })
  }

  if (selectedCategory.value !== 'All') {
    results = results.filter(
      (destination) =>
        destination.category === selectedCategory.value
    )
  }

  results = results.filter(
    (destination) => destination.price <= maxBudget.value
  )

  if (sortBy.value === 'price-low') {
    results.sort((a, b) => a.price - b.price)
  } else if (sortBy.value === 'price-high') {
    results.sort((a, b) => b.price - a.price)
  } else if (sortBy.value === 'rating') {
    results.sort((a, b) => b.rating - a.rating)
  }

  return results
})

function formatPrice(price) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(price)
}

function clearFilters() {
  searchQuery.value = ''
  selectedCategory.value = 'All'
  maxBudget.value = 100000
  sortBy.value = 'recommended'
}

function toggleFavorite(id) {
  if (favorites.value.includes(id)) {
    favorites.value = favorites.value.filter(
      (favoriteId) => favoriteId !== id
    )
  } else {
    favorites.value.push(id)
  }
}

function openDestination(destination) {
  router.push({
    name: 'DestinationDetails',
    params: {
      id: destination.id
    }
  })
}
</script>
