
<template>
  <div class="contact-page">

    <!-- Hero Section -->
    <section class="contact-hero">
      <div class="hero-overlay"></div>

      <div class="hero-content">
        <span class="eyebrow">WE ARE HERE FOR YOU</span>
        <h1>Let's plan your<br /><span>next journey.</span></h1>
        <p>
          Have a question, need travel assistance, or want to plan
          your next adventure? We'd love to hear from you.
        </p>
        <a href="#contact-details" class="hero-button">
          Get in Touch <ArrowDown :size="18" />
        </a>
      </div>

      <div class="hero-bottom">
        <span>VOYAGO TRAVEL EXPERIENCES</span>
        <span>LET'S CONNECT</span>
      </div>
    </section>

    <!-- Contact Details -->
    <section id="contact-details" class="contact-section">
      <div class="section-heading">
        <span class="section-label">CONTACT VOYAGO</span>
        <h2>We'd love to hear from you.</h2>
        <p>
          Our team is ready to help you make your travel plans easier.
        </p>
      </div>

      <div class="contact-layout">

        <!-- Left Contact Information -->
        <div class="contact-info">
          <div class="info-heading">
            <span class="section-label light">GET IN TOUCH</span>
            <h3>Let's start a conversation.</h3>
            <p>
              Reach out to us for travel enquiries, booking assistance
              or any questions about your journey.
            </p>
          </div>

          <div class="info-card">
            <div class="info-icon">
              <UserRound :size="21" />
            </div>
            <div>
              <span>COMPANY OWNER</span>
              <h4>Raj Upadhyay</h4>
            </div>
          </div>

          <div class="info-card">
            <div class="info-icon">
              <Phone :size="21" />
            </div>
            <div>
              <span>PHONE NUMBER</span>
              <a href="tel:921443761">921443761</a>
            </div>
          </div>

          <div class="info-card">
            <div class="info-icon">
              <Clock :size="21" />
            </div>
            <div>
              <span>SUPPORT</span>
              <h4>Travel Enquiries & Assistance</h4>
            </div>
          </div>

          <a
            class="whatsapp-button"
            href="https://wa.me/91921443761"
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle :size="20" />
            Chat on WhatsApp
            <ArrowUpRight :size="18" />
          </a>

          <div class="contact-decoration">
            <Globe2 :size="105" />
          </div>
        </div>

        <!-- Inquiry Form -->
        <div class="contact-form-wrapper">
          <div class="form-heading">
            <span class="section-label">SEND AN ENQUIRY</span>
            <h3>How can we help you?</h3>
            <p>Fill in the details and tell us what you are looking for.</p>
          </div>

          <form class="contact-form" @submit.prevent="submitForm">

            <div class="form-row">
              <div class="form-group">
                <label for="name">Full Name *</label>
                <input
                  id="name"
                  v-model.trim="form.name"
                  type="text"
                  placeholder="Enter your name"
                  required
                />
              </div>

              <div class="form-group">
                <label for="phone">Phone Number *</label>
                <input
                  id="phone"
                  v-model.trim="form.phone"
                  type="tel"
                  placeholder="Enter your phone number"
                  required
                />
              </div>
            </div>

            <div class="form-group">
              <label for="email">Email Address</label>
              <input
                id="email"
                v-model.trim="form.email"
                type="email"
                placeholder="Enter your email address"
              />
            </div>

            <div class="form-group">
              <label for="subject">What do you need help with? *</label>
              <select id="subject" v-model="form.subject" required>
                <option value="" disabled>Select an enquiry type</option>
                <option value="Travel Planning">Travel Planning</option>
                <option value="Destination Information">Destination Information</option>
                <option value="Booking Assistance">Booking Assistance</option>
                <option value="Existing Booking">Existing Booking</option>
                <option value="Other Enquiry">Other Enquiry</option>
              </select>
            </div>

            <div class="form-group">
              <label for="message">Your Message *</label>
              <textarea
                id="message"
                v-model.trim="form.message"
                rows="5"
                placeholder="Tell us how we can help you..."
                required
              ></textarea>
            </div>

            <button class="submit-button" type="submit">
              Send Enquiry
              <ArrowRight :size="18" />
            </button>

            <p v-if="successMessage" class="success-message">
              <CheckCircle2 :size="18" />
              {{ successMessage }}
            </p>

            <p class="form-note">
              Your enquiry will open in WhatsApp so you can send it directly.
            </p>
          </form>
        </div>

      </div>
    </section>

    <!-- Why Contact Us -->
    <section class="why-section">
      <div class="section-heading">
        <span class="section-label">WHY CONNECT WITH US</span>
        <h2>Your journey matters to us.</h2>
        <p>We want your travel planning experience to be simple and enjoyable.</p>
      </div>

      <div class="why-grid">
        <article class="why-card">
          <div class="why-icon"><Headset :size="25" /></div>
          <h3>Personal Assistance</h3>
          <p>Get help with your travel questions and planning requirements.</p>
        </article>

        <article class="why-card">
          <div class="why-icon"><MapPin :size="25" /></div>
          <h3>Travel Guidance</h3>
          <p>Get information to help you choose your next destination.</p>
        </article>

        <article class="why-card">
          <div class="why-icon"><Send :size="25" /></div>
          <h3>Easy Enquiries</h3>
          <p>Share your requirements and connect with us conveniently.</p>
        </article>
      </div>
    </section>

    <!-- FAQ -->
    <section class="faq-section">
      <div class="faq-container">
        <div class="faq-intro">
          <span class="section-label">GOT QUESTIONS?</span>
          <h2>Frequently asked questions.</h2>
          <p>
            Here are some common questions about contacting Voyago.
          </p>
        </div>

        <div class="faq-list">
          <details>
            <summary>How can I contact Voyago?</summary>
            <p>
              You can call the contact number listed on this page
              or send your enquiry through WhatsApp.
            </p>
          </details>

          <details>
            <summary>Can I get help planning a trip?</summary>
            <p>
              Yes. Share your destination, travel preferences and
              requirements with us through the enquiry form.
            </p>
          </details>

          <details>
            <summary>Can I ask about an existing booking?</summary>
            <p>
              Yes. Select Existing Booking in the enquiry form
              and include your booking details in the message.
            </p>
          </details>

          <details>
            <summary>How do I send a travel enquiry?</summary>
            <p>
              Complete the enquiry form and click Send Enquiry.
              Your message will be prepared in WhatsApp.
            </p>
          </details>
        </div>
      </div>
    </section>

    <!-- Final CTA -->
    <section class="contact-cta">
      <div class="cta-content">
        <span class="section-label light">YOUR NEXT ADVENTURE STARTS HERE</span>
        <h2>Ready to explore<br />the world?</h2>
        <p>Let's make your next journey unforgettable.</p>
        <RouterLink to="/explore" class="cta-button">
          Explore Destinations <ArrowRight :size="18" />
        </RouterLink>
      </div>
    </section>

  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { RouterLink } from 'vue-router'

import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  UserRound,
  Phone,
  Clock,
  MessageCircle,
  Globe2,
  CheckCircle2,
  Headset,
  MapPin,
  Send
} from 'lucide-vue-next'

const form = reactive({
  name: '',
  phone: '',
  email: '',
  subject: '',
  message: ''
})

const successMessage = ref('')

function submitForm() {
  const message = `
Hello Voyago!

I would like to make an enquiry.

Name: ${form.name}
Phone: ${form.phone}
Email: ${form.email || 'Not provided'}
Enquiry Type: ${form.subject}

Message:
${form.message}
  `.trim()

  const whatsappUrl =
    `https://wa.me/91921443761?text=${encodeURIComponent(message)}`

  window.open(whatsappUrl, '_blank', 'noopener,noreferrer')

  successMessage.value =
    'WhatsApp opened. Please review and send your enquiry there.'

  form.name = ''
  form.phone = ''
  form.email = ''
  form.subject = ''
  form.message = ''
}
</script>
