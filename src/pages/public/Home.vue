
<template>
  <div class="home-page">

    <!-- HERO SECTION -->
    <section class="hero">
      <div class="hero-overlay"></div>

      <div class="hero-content">
        <span class="hero-tag">YOUR JOURNEY STARTS HERE</span>

        <h1>
          Explore The World,
          <span>Find Your Paradise.</span>
        </h1>

        <p>
          Discover amazing destinations and create unforgettable
          memories with carefully planned travel experiences.
        </p>

        <!-- SEARCH BOX -->
        <div class="search-box">
          <div class="search-field">
            <label>Destination</label>
            <input type="text" placeholder="Where do you want to go?" />
          </div>

          <div class="search-field">
            <label>Check In</label>
            <input type="date" />
          </div>

          <div class="search-field">
            <label>Travelers</label>
            <select>
              <option>2 Travelers</option>
              <option>1 Traveler</option>
              <option>3 Travelers</option>
              <option>4 Travelers</option>
              <option>5+ Travelers</option>
            </select>
          </div>

          <button class="search-btn">
            Search Trips
          </button>
        </div>
      </div>

      <div class="hero-bottom">
        <span>✦ Explore beyond boundaries</span>
        <span>Discover. Experience. Remember.</span>
      </div>
    </section>

    <!-- DESTINATIONS -->
    <section class="section destinations-section">
      <div class="section-heading">
        <div>
          <span class="eyebrow">EXPLORE PLACES</span>
          <h2>Popular Destinations</h2>
          <p>Discover the most loved places around the world.</p>
        </div>

        <RouterLink to="/explore" class="view-link">
          View All Destinations →
        </RouterLink>
      </div>

      <div class="destination-grid">
        <article class="destination-card destination-large">
          <img
            src="https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=900"
            alt="New York City"
          />
          <div class="card-overlay">
            <span>United States</span>
            <h3>New York</h3>
          </div>
        </article>

        <article class="destination-card">
          <img
            src="https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800"
            alt="Paris"
          />
          <div class="card-overlay">
            <span>France</span>
            <h3>Paris</h3>
          </div>
        </article>

        <article class="destination-card">
          <img
            src="https://images.unsplash.com/photo-1530789253388-582c481c54b0?w=800"
            alt="Bali"
          />
          <div class="card-overlay">
            <span>Indonesia</span>
            <h3>Bali</h3>
          </div>
        </article>

        <article class="destination-card">
          <img
            src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800"
            alt="Dubai"
          />
          <div class="card-overlay">
            <span>United Arab Emirates</span>
            <h3>Dubai</h3>
          </div>
        </article>

        <article class="destination-card">
          <img
            src="https://images.unsplash.com/photo-1528181304800-259b08848526?w=800"
            alt="Thailand"
          />
          <div class="card-overlay">
            <span>Thailand</span>
            <h3>Thailand</h3>
          </div>
        </article>
      </div>
    </section>

    <!-- TRAVEL PACKAGES -->
    <section class="section packages-section">
      <div class="section-heading">
        <div>
          <span class="eyebrow">HANDPICKED FOR YOU</span>
          <h2>Featured Travel Packages</h2>
          <p>Find your perfect getaway at an amazing price.</p>
        </div>

        <RouterLink to="/explore" class="view-link">
          Explore Packages →
        </RouterLink>
      </div>

      <div class="package-grid">

        <article class="package-card">
          <div class="package-image">
            <img
              src="https://images.unsplash.com/photo-1533105079780-92b9be482077?w=900"
              alt="Santorini travel package"
            />
            <span class="package-label">BEST SELLER</span>
          </div>

          <div class="package-info">
            <div class="package-location">📍 Greece</div>
            <h3>Santorini Island Escape</h3>
            <div class="package-meta">
              <span>◷ 5 Days / 4 Nights</span>
              <span>★ 4.9</span>
            </div>
            <div class="package-price">
              <div>
                <small>Starting from</small>
                <h4>₹45,999 <span>/ person</span></h4>
              </div>
              <RouterLink to="/explore" class="book-btn">
                View Trip
              </RouterLink>
            </div>
          </div>
        </article>

        <article class="package-card">
          <div class="package-image">
            <img
              src="https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=900"
              alt="Maldives travel package"
            />
            <span class="package-label">POPULAR</span>
          </div>

          <div class="package-info">
            <div class="package-location">📍 Maldives</div>
            <h3>Maldives Luxury Retreat</h3>
            <div class="package-meta">
              <span>◷ 4 Days / 3 Nights</span>
              <span>★ 4.8</span>
            </div>
            <div class="package-price">
              <div>
                <small>Starting from</small>
                <h4>₹39,999 <span>/ person</span></h4>
              </div>
              <RouterLink to="/explore" class="book-btn">
                View Trip
              </RouterLink>
            </div>
          </div>
        </article>

        <article class="package-card">
          <div class="package-image">
            <img
              src="https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=900"
              alt="Swiss Alps travel package"
            />
            <span class="package-label">ADVENTURE</span>
          </div>

          <div class="package-info">
            <div class="package-location">📍 Switzerland</div>
            <h3>Swiss Alps Adventure</h3>
            <div class="package-meta">
              <span>◷ 7 Days / 6 Nights</span>
              <span>★ 5.0</span>
            </div>
            <div class="package-price">
              <div>
                <small>Starting from</small>
                <h4>₹79,999 <span>/ person</span></h4>
              </div>
              <RouterLink to="/explore" class="book-btn">
                View Trip
              </RouterLink>
            </div>
          </div>
        </article>

      </div>
    </section>

    <!-- WHY CHOOSE US -->
    <section class="why-section">
      <div class="why-content">
        <span class="eyebrow">WHY VOYAGO</span>
        <h2>Travel Better. Travel Smarter.</h2>
        <p>
          We make planning your next adventure simple,
          comfortable and memorable.
        </p>

        <div class="features-grid">
          <div class="feature">
            <span class="feature-icon">✈</span>
            <h3>Easy Booking</h3>
            <p>Book your next adventure in just a few simple steps.</p>
          </div>

          <div class="feature">
            <span class="feature-icon">♧</span>
            <h3>Best Experiences</h3>
            <p>Discover carefully selected travel experiences.</p>
          </div>

          <div class="feature">
            <span class="feature-icon">♡</span>
            <h3>Personalized Trips</h3>
            <p>Find journeys that match your travel preferences.</p>
          </div>

          <div class="feature">
            <span class="feature-icon">☏</span>
            <h3>Travel Support</h3>
            <p>Get assistance whenever you need help.</p>
          </div>
        </div>
      </div>

      <div class="why-image">
        <img
          src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1000"
          alt="Beautiful mountain lake"
        />
      </div>
    </section>

    <!-- NEWSLETTER -->
    <section class="newsletter">
      <div>
        <span class="eyebrow">STAY INSPIRED</span>
        <h2>Your Next Adventure Awaits.</h2>
        <p>Get travel inspiration and exclusive offers in your inbox.</p>
      </div>

      <form class="newsletter-form" @submit.prevent>
        <input type="email" placeholder="Enter your email address" />
        <button type="submit">Subscribe →</button>
      </form>
    </section>

  </div>
</template>

<style scoped>
.home-page {
  color: #17243c;
}

/* HERO */
.hero {
  min-height: 690px;
  position: relative;
  display: flex;
  align-items: center;
  background:
    url('https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=2000')
    center/cover no-repeat;
  color: white;
  padding: 80px 8%;
}

.hero-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    90deg,
    rgba(8, 20, 39, 0.88),
    rgba(8, 20, 39, 0.45)
  );
}

.hero-content {
  position: relative;
  z-index: 1;
  max-width: 1050px;
  width: 100%;
}

.hero-tag,
.eyebrow {
  color: #2563eb;
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 2px;
}

.hero-tag {
  color: #93c5fd;
}

.hero h1 {
  font-size: clamp(42px, 6vw, 72px);
  line-height: 1.1;
  max-width: 800px;
  margin: 22px 0;
  font-weight: 800;
}

.hero h1 span {
  display: block;
  color: #93c5fd;
}

.hero-content > p {
  max-width: 580px;
  color: #e2e8f0;
  line-height: 1.8;
  font-size: 17px;
}

.search-box {
  display: grid;
  grid-template-columns: 1.5fr 1fr 1fr auto;
  gap: 15px;
  align-items: center;
  padding: 18px;
  margin-top: 40px;
  background: white;
  border-radius: 14px;
  color: #17243c;
  box-shadow: 0 15px 50px rgba(0,0,0,0.15);
}

.search-field {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 0 10px;
}

.search-field label {
  font-size: 12px;
  font-weight: 700;
  color: #64748b;
}

.search-field input,
.search-field select {
  border: none;
  outline: none;
  background: transparent;
  width: 100%;
  color: #17243c;
  font-size: 14px;
}

.search-btn,
.newsletter-form button {
  border: none;
  background: #2563eb;
  color: white;
  border-radius: 9px;
  padding: 17px 23px;
  font-weight: 700;
  cursor: pointer;
}

.hero-bottom {
  position: absolute;
  bottom: 25px;
  left: 8%;
  right: 8%;
  display: flex;
  justify-content: space-between;
  color: #e2e8f0;
  font-size: 13px;
}

/* COMMON SECTION */
.section {
  padding: 90px 8%;
}

.section-heading {
  display: flex;
  justify-content: space-between;
  align-items: end;
  gap: 20px;
  margin-bottom: 35px;
}

.section-heading h2,
.why-content h2,
.newsletter h2 {
  font-size: clamp(28px, 4vw, 40px);
  margin: 12px 0;
  color: #17243c;
}

.section-heading p,
.newsletter p {
  color: #64748b;
  margin: 0;
}

.view-link {
  color: #2563eb;
  text-decoration: none;
  font-weight: 700;
  white-space: nowrap;
}

/* DESTINATIONS */
.destination-grid {
  display: grid;
  grid-template-columns: 1.3fr 1fr 1fr;
  grid-template-rows: 230px 230px;
  gap: 18px;
}

.destination-card {
  position: relative;
  overflow: hidden;
  border-radius: 15px;
}

.destination-large {
  grid-row: span 2;
}

.destination-card img,
.package-image img,
.why-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.destination-card img {
  transition: transform 0.5s ease;
}

.destination-card:hover img {
  transform: scale(1.07);
}

.card-overlay {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  justify-content: end;
  padding: 25px;
  background: linear-gradient(transparent, rgba(0,0,0,0.75));
  color: white;
}

.card-overlay span {
  font-size: 13px;
}

.card-overlay h3 {
  font-size: 25px;
  margin: 7px 0 0;
}

/* PACKAGES */
.packages-section {
  background: #f5f8fc;
}

.package-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 25px;
}

.package-card {
  overflow: hidden;
  background: white;
  border-radius: 15px;
  box-shadow: 0 8px 30px rgba(15, 23, 42, 0.06);
}

.package-image {
  height: 230px;
  position: relative;
  overflow: hidden;
}

.package-label {
  position: absolute;
  top: 16px;
  left: 16px;
  background: white;
  color: #2563eb;
  padding: 8px 12px;
  border-radius: 5px;
  font-size: 10px;
  font-weight: 800;
}

.package-info {
  padding: 23px;
}

.package-location {
  font-size: 13px;
  color: #64748b;
}

.package-info h3 {
  margin: 12px 0;
  font-size: 20px;
}

.package-meta {
  display: flex;
  justify-content: space-between;
  color: #64748b;
  font-size: 13px;
  padding: 12px 0;
  border-bottom: 1px solid #edf0f5;
}

.package-price {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  margin-top: 18px;
}

.package-price small {
  color: #64748b;
}

.package-price h4 {
  font-size: 20px;
  margin: 5px 0 0;
}

.package-price h4 span {
  font-size: 11px;
  color: #64748b;
  font-weight: 400;
}

.book-btn {
  background: #eff6ff;
  color: #2563eb;
  text-decoration: none;
  padding: 11px 15px;
  border-radius: 7px;
  font-size: 13px;
  font-weight: 700;
}

/* WHY CHOOSE US */
.why-section {
  padding: 90px 8%;
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  align-items: center;
  gap: 65px;
}

.why-content > p {
  color: #64748b;
  line-height: 1.7;
}

.features-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 30px;
  margin-top: 35px;
}

.feature-icon {
  display: inline-flex;
  width: 43px;
  height: 43px;
  align-items: center;
  justify-content: center;
  background: #eff6ff;
  color: #2563eb;
  border-radius: 10px;
  font-size: 23px;
}

.feature h3 {
  font-size: 16px;
  margin: 13px 0 7px;
}

.feature p {
  font-size: 13px;
  line-height: 1.6;
  color: #64748b;
}

.why-image {
  height: 480px;
  overflow: hidden;
  border-radius: 20px;
}

/* NEWSLETTER */
.newsletter {
  margin: 0 8% 80px;
  padding: 55px;
  border-radius: 18px;
  background: #eff6ff;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 30px;
}

.newsletter-form {
  display: flex;
  width: 440px;
  max-width: 100%;
  padding: 7px;
  background: white;
  border-radius: 10px;
}

.newsletter-form input {
  min-width: 0;
  flex: 1;
  padding: 12px;
  border: none;
  outline: none;
}

.newsletter-form button {
  white-space: nowrap;
  padding: 13px 17px;
}

/* RESPONSIVE */
@media (max-width: 950px) {
  .search-box {
    grid-template-columns: 1fr 1fr;
  }

  .package-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .why-section {
    grid-template-columns: 1fr;
  }

  .why-image {
    height: 350px;
  }

  .newsletter {
    flex-direction: column;
    align-items: flex-start;
  }
}

@media (max-width: 650px) {
  .hero {
    min-height: 750px;
    padding: 65px 6%;
  }

  .search-box {
    grid-template-columns: 1fr;
  }

  .search-field {
    padding: 10px;
  }

  .hero-bottom {
    left: 6%;
    right: 6%;
    font-size: 11px;
  }

  .section {
    padding: 60px 6%;
  }

  .section-heading {
    align-items: flex-start;
    flex-direction: column;
  }

  .destination-grid {
    grid-template-columns: 1fr 1fr;
    grid-template-rows: 250px 180px 180px;
  }

  .destination-large {
    grid-column: span 2;
    grid-row: span 1;
  }

  .package-grid {
    grid-template-columns: 1fr;
  }

  .why-section {
    padding: 60px 6%;
    gap: 30px;
  }

  .features-grid {
    gap: 20px;
  }

  .why-image {
    height: 280px;
  }

  .newsletter {
    margin: 0 6% 50px;
    padding: 30px 20px;
  }

  .newsletter-form {
    flex-direction: column;
    gap: 8px;
  }
}
</style>
