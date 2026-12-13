
<template>
  <div class="about-page">
    <!-- Hero -->
    <section class="about-hero">
      <div class="hero-overlay"></div>

      <div class="hero-content">
        <span class="eyebrow">DISCOVER VOYAGO</span>
        <h1>Travel beyond<br />the <span>ordinary.</span></h1>
        <p>
          We believe every journey has a story. Let us help you discover
          incredible destinations and create memories that last forever.
        </p>
        <RouterLink to="/explore" class="hero-button">
          Explore Destinations <ArrowRight :size="18" />
        </RouterLink>
      </div>

      <div class="hero-bottom">
        <span>YOUR JOURNEY. YOUR STORY.</span>
        <span>EST. 2026</span>
      </div>
    </section>

    <!-- Our Story -->
    <section class="story-section section-container">
      <div class="story-image">
        <img
          src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1000&q=85"
          alt="Beautiful mountain lake travel destination"
        />
        <div class="image-caption">
          <span>THE WORLD IS WAITING</span>
          <strong>Find your next adventure.</strong>
        </div>
      </div>

      <div class="story-content">
        <span class="section-label">OUR STORY</span>
        <h2>Making travel simple, meaningful and unforgettable.</h2>
        <p>
          Voyago was created with one simple idea: planning a trip should be
          just as exciting as the journey itself.
        </p>
        <p>
          We bring destinations, travel inspiration and booking experiences
          together in one place, helping travellers plan their next adventure
          with confidence.
        </p>

        <div class="story-highlight">
          <span class="highlight-line"></span>
          <p>Don't just visit places. Experience them.</p>
        </div>
      </div>
    </section>

    <!-- Mission -->
    <section class="mission-section">
      <div class="section-container mission-inner">
        <span class="section-label light">OUR PURPOSE</span>
        <h2>Our mission is to make<br />the world feel closer.</h2>
        <p>
          We want to make discovering new places easier, more accessible
          and more exciting for everyone.
        </p>
      </div>
    </section>

    <!-- Values -->
    <section class="values-section section-container">
      <div class="section-heading">
        <span class="section-label">WHY VOYAGO</span>
        <h2>Travel with confidence.</h2>
        <p>Everything you need to make your next journey easier.</p>
      </div>

      <div class="values-grid">
        <article class="value-card">
          <div class="value-icon"><Globe2 :size="25" /></div>
          <h3>Explore More</h3>
          <p>
            Discover beautiful destinations and find inspiration for
            your next adventure.
          </p>
        </article>

        <article class="value-card">
          <div class="value-icon"><Compass :size="25" /></div>
          <h3>Easy Planning</h3>
          <p>
            Find travel information and plan your trip through a simple,
            user-friendly experience.
          </p>
        </article>

        <article class="value-card">
          <div class="value-icon"><Heart :size="25" /></div>
          <h3>Memorable Journeys</h3>
          <p>
            Make every trip special with experiences and destinations
            worth remembering.
          </p>
        </article>
      </div>
    </section>

    <!-- CTA -->
    <section class="about-cta">
      <div class="cta-content">
        <span class="section-label light">YOUR NEXT CHAPTER</span>
        <h2>The world is full of<br />places to discover.</h2>
        <p>Where will your next journey take you?</p>
        <RouterLink to="/explore" class="cta-button">
          Start Exploring <ArrowRight :size="18" />
        </RouterLink>
      </div>
    </section>
  </div>
</template>

<script setup>
import { RouterLink } from 'vue-router'
import {
  ArrowRight,
  Globe2,
  Compass,
  Heart
} from 'lucide-vue-next'
</script>
