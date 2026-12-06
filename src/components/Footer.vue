
<template>
  <footer class="footer">
    <div class="footer-content">
      <div class="brand-section">
        <h2>Voyago<span>.</span></h2>
        <p>
          Discover the world, one journey at a time.
          Make every trip unforgettable.
        </p>
      </div>

      <div class="footer-links">
        <h3>Quick Links</h3>
        <RouterLink to="/">Home</RouterLink>
        <RouterLink to="/explore">Explore</RouterLink>
        <a href="#about">About Us</a>
      </div>

      <div class="footer-links">
        <h3>Support</h3>
        <a href="#help">Help Center</a>
        <a href="#privacy">Privacy Policy</a>
        <a href="#terms">Terms & Conditions</a>
      </div>
    </div>

    <div class="copyright">
      © 2026 Voyago. All rights reserved.
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background: #101c35;
  color: white;
  padding: 55px 8% 20px;
  font-family: Arial, sans-serif;
}

.footer-content {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  gap: 50px;
  padding-bottom: 40px;
}

.brand-section h2 {
  font-size: 28px;
  margin: 0 0 15px;
}

.brand-section h2 span {
  color: #60a5fa;
}

.brand-section p {
  color: #aab5c8;
  line-height: 1.7;
  max-width: 300px;
}

.footer-links {
  display: flex;
  flex-direction: column;
  gap: 13px;
}

.footer-links h3 {
  margin: 0 0 8px;
}

.footer-links a {
  color: #aab5c8;
  text-decoration: none;
  font-size: 14px;
}

.copyright {
  border-top: 1px solid #293750;
  padding-top: 20px;
  text-align: center;
  color: #aab5c8;
  font-size: 13px;
}

@media (max-width: 650px) {
  .footer-content {
    grid-template-columns: 1fr;
    gap: 30px;
  }
}
</style>
