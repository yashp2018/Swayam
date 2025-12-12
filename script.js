// ===== Mobile Menu Toggle =====
const hamburger = document.getElementById("hamburger")
const navMenu = document.getElementById("navMenu")

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active")
  navMenu.classList.toggle("active")
})

// Close menu when link is clicked
document.querySelectorAll(".nav-menu a").forEach((link) => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("active")
    navMenu.classList.remove("active")
  })
})

// ===== Hero Slider =====
const slides = document.querySelectorAll(".slide")
const sliderPrev = document.getElementById("sliderPrev")
const sliderNext = document.getElementById("sliderNext")
const progressBar = document.querySelector(".progress-bar")
let currentSlide = 0
let autoSlideTimer

function showSlide(n) {
  slides.forEach((slide) => slide.classList.remove("active"))
  slides[n].classList.add("active")

  // Update progress bar
  const progress = ((n + 1) / slides.length) * 100
  progressBar.style.width = progress + "%"

  // Update ARIA
  document.querySelector(".slider-progress").setAttribute("aria-valuenow", n + 1)
}

function nextSlide() {
  currentSlide = (currentSlide + 1) % slides.length
  showSlide(currentSlide)
  resetAutoSlide()
}

function prevSlide() {
  currentSlide = (currentSlide - 1 + slides.length) % slides.length
  showSlide(currentSlide)
  resetAutoSlide()
}

function resetAutoSlide() {
  clearTimeout(autoSlideTimer)
  autoSlideTimer = setTimeout(nextSlide, 6000)
}

sliderNext.addEventListener("click", nextSlide)
sliderPrev.addEventListener("click", prevSlide)

// Keyboard navigation
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight") nextSlide()
  if (e.key === "ArrowLeft") prevSlide()
})

// Auto-advance slides
autoSlideTimer = setTimeout(nextSlide, 6000)

// Pause auto-advance on hover
const heroSlider = document.querySelector(".hero-slider")
heroSlider.addEventListener("mouseenter", () => clearTimeout(autoSlideTimer))
heroSlider.addEventListener("mouseleave", () => resetAutoSlide())

// Pause on reduced motion
if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  clearTimeout(autoSlideTimer)
}

// ===== Modal Functionality =====
function openModal(modalId) {
  let modal
  if (modalId === "program1" || modalId === "program2" || modalId === "program3") {
    modal = document.getElementById("newsletterModal")
  } else {
    modal = document.getElementById(modalId)
  }
  if (modal) {
    modal.classList.add("active")
    modal.setAttribute("aria-hidden", "false")
    document.body.style.overflow = "hidden"
  }
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId)
  if (modal) {
    modal.classList.remove("active")
    modal.setAttribute("aria-hidden", "true")
    document.body.style.overflow = "auto"
  }
}

// Close modal on outside click
document.querySelectorAll(".modal").forEach((modal) => {
  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      closeModal(modal.id)
    }
  })
})

// Close modal on Escape key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    document.querySelectorAll(".modal.active").forEach((modal) => {
      closeModal(modal.id)
    })
  }
})

// ===== Newsletter Form Handler =====
function handleNewsletterSubmit(e) {
  e.preventDefault()
  const form = e.target
  const email = form.querySelector('input[type="email"]').value

  // Simulate form submission
  console.log("Newsletter subscription:", email)

  // Reset form
  form.reset()

  // Show success message (in real app, would be server response)
  showNotification("Thank you for subscribing!", "success")
}

// ===== Contact Form Handler =====
function handleContactForm(e) {
  e.preventDefault()
  const form = e.target
  const formMessage = document.getElementById("formMessage")

  // Collect form data
  const formData = new FormData(form)
  const data = Object.fromEntries(formData)

  // Simulate form submission (in real app, would send to server)
  console.log("Contact form data:", data)

  // Show success message
  formMessage.textContent = "Thank you! We'll be in touch soon."
  formMessage.classList.add("success")
  formMessage.classList.remove("error")

  // Reset form
  form.reset()

  // Clear message after 3 seconds
  setTimeout(() => {
    formMessage.classList.remove("success")
    formMessage.textContent = ""
  }, 3000)
}

// ===== Notification Helper =====
function showNotification(message, type = "success") {
  const notification = document.createElement("div")
  notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        background: ${type === "success" ? "rgba(15, 157, 88, 0.2)" : "rgba(255, 138, 0, 0.2)"};
        color: ${type === "success" ? "#0f9d58" : "#ff8a00"};
        border: 1px solid ${type === "success" ? "#0f9d58" : "#ff8a00"};
        border-radius: 8px;
        z-index: 2000;
        animation: slideInRight 0.3s ease-out;
    `
  notification.textContent = message
  document.body.appendChild(notification)

  setTimeout(() => {
    notification.remove()
  }, 3000)
}

// ===== Lazy Loading Intersection Observer =====
const imageObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const img = entry.target
      img.style.opacity = "1"
      observer.unobserve(img)
    }
  })
})

document.querySelectorAll("img").forEach((img) => {
  img.style.opacity = "0"
  img.style.transition = "opacity 0.3s ease-out"
  imageObserver.observe(img)
})

// ===== Smooth Scroll Offset for Fixed Nav =====
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const href = this.getAttribute("href")
    if (href === "#") return

    e.preventDefault()
    const target = document.querySelector(href)
    if (target) {
      const offsetTop = target.offsetTop - 80
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      })
    }
  })
})

// ===== Accessibility: Live Region Announcements =====
function announceSlide(slideNumber) {
  const announcement = `Slide ${slideNumber} of ${slides.length}`
  console.log(announcement)
}

// ===== Performance: Scroll Animation =====
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
}

const scrollObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.animation = "slideInUp 0.6s ease-out forwards"
      scrollObserver.unobserve(entry.target)
    }
  })
}, observerOptions)

// Apply scroll animations to sections
document.querySelectorAll(".section > .container").forEach((el) => {
  el.style.opacity = "0"
  scrollObserver.observe(el)
})

// Log initial page metrics for SEO
console.log("SwayamNashik Landing Page Loaded")
console.log("Page Title:", document.title)
console.log("Meta Description:", document.querySelector('meta[name="description"]')?.content)
