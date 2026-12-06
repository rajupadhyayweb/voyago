
<template>
  <div class="explore-page">
    <!-- PAGE HEADER -->
    <section class="page-header">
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
import { useRouter } from 'vue-router'
import { ref, computed } from 'vue'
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
const searchQuery = ref('')
const selectedCategory = ref('All')
const maxBudget = ref(100000)
const sortBy = ref('recommended')
const favorites = ref([])
const activeDestination = ref(null)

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

<style scoped>
.explore-page {
  min-height: 100vh;
  background: #f8fafc;
  color: #17243c;
}

/* PAGE HEADER */
.page-header {
  position: relative;
  overflow: hidden;
  padding: 75px 8% 85px;
  color: white;
  background:
    linear-gradient(105deg, rgba(10, 25, 50, 0.94), rgba(20, 50, 90, 0.78)),
    url('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1800')
    center 45% / cover;
}

.header-content {
  max-width: 760px;
  margin: 0 auto;
  text-align: center;
}

.header-content .eyebrow {
  color: #93c5fd;
}

.header-content h1 {
  margin: 18px 0 12px;
  font-size: clamp(38px, 6vw, 62px);
  letter-spacing: -2px;
}

.header-content > p {
  color: #dbeafe;
  font-size: 16px;
  line-height: 1.7;
  max-width: 600px;
  margin: 0 auto;
}

.search-bar {
  display: flex;
  align-items: center;
  gap: 13px;
  max-width: 620px;
  margin: 32px auto 0;
  padding: 8px 17px;
  border-radius: 12px;
  background: white;
  color: #64748b;
  box-shadow: 0 12px 35px rgba(0, 0, 0, 0.15);
}

.search-bar input {
  width: 100%;
  padding: 12px 0;
  border: 0;
  outline: none;
  color: #17243c;
  font-size: 14px;
  background: transparent;
}

.clear-search {
  display: grid;
  place-items: center;
  border: 0;
  background: transparent;
  color: #64748b;
  cursor: pointer;
}

/* MAIN CONTENT */
.explore-container {
  padding: 65px 8% 90px;
}

.results-heading {
  display: flex;
  justify-content: space-between;
  align-items: end;
  gap: 20px;
  margin-bottom: 30px;
}

.eyebrow {
  color: #2563eb;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 1.8px;
}

.results-heading h2 {
  margin: 9px 0 5px;
  font-size: 32px;
  letter-spacing: -0.8px;
}

.results-heading p {
  margin: 0;
  color: #64748b;
  font-size: 14px;
}

.sort-control {
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 11px 13px;
  border: 1px solid #e2e8f0;
  border-radius: 9px;
  background: white;
  color: #64748b;
}

.sort-control select {
  border: 0;
  outline: none;
  background: transparent;
  color: #17243c;
  font-size: 13px;
  cursor: pointer;
}

/* LAYOUT */
.explore-layout {
  display: grid;
  grid-template-columns: 245px minmax(0, 1fr);
  align-items: start;
  gap: 28px;
}

/* FILTERS */
.filter-panel {
  position: sticky;
  top: 20px;
  padding: 22px;
  background: white;
  border: 1px solid #e8edf4;
  border-radius: 13px;
}

.filter-title,
.filter-title > div {
  display: flex;
  align-items: center;
}

.filter-title {
  justify-content: space-between;
  gap: 10px;
}

.filter-title > div {
  gap: 9px;
  color: #2563eb;
}

.filter-title h3 {
  margin: 0;
  color: #17243c;
  font-size: 16px;
}

.reset-btn {
  padding: 0;
  border: 0;
  background: transparent;
  color: #2563eb;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
}

.filter-group {
  margin-top: 28px;
}

.filter-group h4 {
  margin: 0 0 17px;
  font-size: 14px;
}

.filter-option {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 14px 0;
  color: #64748b;
  font-size: 13px;
  cursor: pointer;
}

.filter-option input {
  accent-color: #2563eb;
  width: 15px;
  height: 15px;
}

.filter-divider {
  height: 1px;
  margin-top: 25px;
  background: #edf0f5;
}

.budget-select {
  width: 100%;
  padding: 12px;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  background: white;
  color: #17243c;
  outline-color: #2563eb;
}

.filter-hint {
  color: #94a3b8;
  font-size: 11px;
}

.filter-note {
  padding: 15px;
  margin-top: 25px;
  border-radius: 10px;
  background: #eff6ff;
}

.note-icon {
  color: #2563eb;
  font-size: 21px;
}

.filter-note h4 {
  margin: 10px 0 6px;
  font-size: 13px;
}

.filter-note p {
  margin: 0;
  color: #64748b;
  font-size: 12px;
  line-height: 1.6;
}

/* DESTINATION CARDS */
.destination-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 22px;
}

.destination-card {
  overflow: hidden;
  border: 1px solid #e8edf4;
  border-radius: 13px;
  background: white;
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}

.destination-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 15px 35px rgba(15, 23, 42, 0.09);
}

.destination-image {
  position: relative;
  height: 220px;
  overflow: hidden;
}

.destination-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.destination-card:hover .destination-image img {
  transform: scale(1.06);
}

.category-tag {
  position: absolute;
  left: 14px;
  top: 14px;
  padding: 7px 11px;
  border-radius: 6px;
  background: white;
  color: #2563eb;
  font-size: 11px;
  font-weight: 700;
}

.favorite-btn {
  position: absolute;
  right: 14px;
  top: 14px;
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border: 0;
  border-radius: 50%;
  background: white;
  color: #475569;
  cursor: pointer;
}

.favorite-btn.active {
  color: #e11d48;
}

.favorite-btn.active svg {
  fill: currentColor;
}

.destination-info {
  padding: 19px;
}

.location {
  display: flex;
  align-items: center;
  gap: 6px;
  color: #64748b;
  font-size: 12px;
}

.location svg {
  color: #2563eb;
}

.destination-info h3 {
  margin: 10px 0 7px;
  font-size: 21px;
}

.description {
  min-height: 40px;
  margin: 0;
  color: #64748b;
  font-size: 12px;
  line-height: 1.6;
}

.destination-meta {
  display: flex;
  justify-content: space-between;
  padding: 15px 0;
  margin-top: 10px;
  border-bottom: 1px solid #edf0f5;
  color: #64748b;
  font-size: 11px;
}

.destination-meta span {
  display: flex;
  align-items: center;
  gap: 6px;
}

.rating {
  color: #d97706;
  font-weight: 700;
}

.card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  padding-top: 15px;
}

.price {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.price small {
  color: #94a3b8;
  font-size: 10px;
}

.price strong {
  font-size: 19px;
  color: #17243c;
}

.details-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 11px 13px;
  border: 0;
  border-radius: 8px;
  background: #eff6ff;
  color: #2563eb;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
}

.details-btn:hover,
.reset-empty-btn:hover {
  background: #dbeafe;
}

/* EMPTY STATE */
.empty-state {
  padding: 70px 20px;
  border: 1px dashed #cbd5e1;
  border-radius: 14px;
  text-align: center;
  background: white;
}

.empty-icon {
  display: inline-grid;
  place-items: center;
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: #eff6ff;
  color: #2563eb;
}

.empty-state h3 {
  margin: 18px 0 8px;
}

.empty-state p {
  color: #64748b;
  font-size: 14px;
}

.reset-empty-btn {
  margin-top: 12px;
  padding: 11px 18px;
  border: 0;
  border-radius: 8px;
  background: #eff6ff;
  color: #2563eb;
  font-weight: 700;
  cursor: pointer;
}

/* DETAIL MODAL */
.modal-backdrop {
  position: fixed;
  z-index: 100;
  inset: 0;
  display: grid;
  place-items: center;
  padding: 20px;
  background: rgba(15, 23, 42, 0.65);
}

.destination-modal {
  position: relative;
  width: min(100%, 520px);
  max-height: 90vh;
  overflow-y: auto;
  border-radius: 16px;
  background: white;
}

.modal-close {
  position: absolute;
  z-index: 1;
  top: 13px;
  right: 13px;
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  border: 0;
  border-radius: 50%;
  background: white;
  color: #17243c;
  cursor: pointer;
}

.modal-image {
  display: block;
  width: 100%;
  height: 240px;
  object-fit: cover;
}

.modal-content {
  padding: 25px;
}

.modal-content h2 {
  margin: 9px 0;
  font-size: 28px;
}

.modal-content > p {
  color: #64748b;
  line-height: 1.7;
  font-size: 14px;
}

.modal-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  margin: 18px 0;
  color: #64748b;
  font-size: 13px;
}

.modal-meta span {
  display: flex;
  align-items: center;
  gap: 6px;
}

.modal-price {
  display: flex;
  flex-direction: column;
  gap: 5px;
  padding: 17px;
  border-radius: 10px;
  background: #f8fafc;
}

.modal-price span,
.modal-price small {
  color: #64748b;
  font-size: 12px;
}

.modal-price strong {
  font-size: 25px;
}

.modal-action {
  width: 100%;
  margin-top: 18px;
  padding: 14px;
  border: 0;
  border-radius: 9px;
  background: #2563eb;
  color: white;
  font-weight: 700;
  cursor: pointer;
}

/* RESPONSIVE */
@media (max-width: 1000px) {
  .explore-container {
    padding-left: 5%;
    padding-right: 5%;
  }

  .explore-layout {
    grid-template-columns: 210px minmax(0, 1fr);
    gap: 18px;
  }

  .destination-grid {
    gap: 15px;
  }
}

@media (max-width: 720px) {
  .page-header {
    padding: 60px 6%;
  }

  .explore-container {
    padding: 45px 6% 65px;
  }

  .explore-layout {
    grid-template-columns: 1fr;
  }

  .filter-panel {
    position: static;
  }

  .results-heading {
    align-items: flex-start;
    flex-direction: column;
  }

  .destination-grid {
    grid-template-columns: 1fr;
  }

  .destination-image {
    height: 230px;
  }
}

@media (max-width: 420px) {
  .card-footer {
    align-items: flex-start;
    flex-direction: column;
  }

  .details-btn {
    width: 100%;
    justify-content: center;
  }
}
</style>
