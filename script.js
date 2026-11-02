// Wait for DOM to load
document.addEventListener("DOMContentLoaded", function () {
  // Initialize AOS (Animate on Scroll)
  AOS.init({
    duration: 800,
    easing: "ease-in-out",
    once: true,
    mirror: false,
  });

  // DOM Elements
  const menuToggle = document.querySelector(".menu-toggle");
  const navMenu = document.querySelector(".nav-menu");
  const navLinks = document.querySelectorAll(".nav-menu a");
  const header = document.querySelector("header");
  const contactForm = document.getElementById("contactForm");
  const yearSpan = document.getElementById("year");

  // Set current year in footer
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // Mobile Menu Toggle
  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", (e) => {
      e.stopPropagation();
      const isActive = navMenu.classList.toggle("active");

      // Update icon
      menuToggle.innerHTML = isActive ? '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';

      // Prevent body scroll when menu is open
      document.body.style.overflow = isActive ? "hidden" : "";
    });
  }

  // Close menu when clicking outside
  document.addEventListener("click", (e) => {
    if (navMenu && navMenu.classList.contains("active") && !navMenu.contains(e.target) && !menuToggle.contains(e.target)) {
      navMenu.classList.remove("active");
      menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
      document.body.style.overflow = "";
    }
  });

  // Close menu when clicking on a link
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (navMenu.classList.contains("active")) {
        navMenu.classList.remove("active");
        menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
        document.body.style.overflow = "";
      }
    });
  });

  // Header scroll effect
  function handleHeaderScroll() {
    if (window.scrollY > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  }

  window.addEventListener("scroll", handleHeaderScroll);

  // Smooth scrolling for navigation links
  navLinks.forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();

      const targetId = this.getAttribute("href");
      if (targetId === "#") return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        const headerHeight = header.offsetHeight;
        const targetPosition = targetElement.offsetTop - headerHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: "smooth",
        });

        // Update active link
        navLinks.forEach((link) => link.classList.remove("active"));
        this.classList.add("active");
      }
    });
  });

  // Update active link on scroll
  function updateActiveLink() {
    const sections = document.querySelectorAll("section[id]");
    const scrollPosition = window.scrollY + header.offsetHeight + 100;

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionBottom = sectionTop + section.offsetHeight;
      const sectionId = section.getAttribute("id");

      if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
        navLinks.forEach((link) => {
          link.classList.remove("active");
          if (link.getAttribute("href") === `#${sectionId}`) {
            link.classList.add("active");
          }
        });
      }
    });
  }

  window.addEventListener("scroll", updateActiveLink);

  // Form submission with validation and animation
  if (contactForm) {
    contactForm.addEventListener("submit", async function (e) {
      e.preventDefault();

      // Get form data
      const formData = {
        name: document.getElementById("name")?.value.trim(),
        email: document.getElementById("email")?.value.trim(),
        subject: document.getElementById("subject")?.value.trim(),
        message: document.getElementById("message")?.value.trim(),
      };

      // Validate form
      if (!validateForm(formData)) {
        return;
      }

      // Show loading state
      const submitBtn = this.querySelector('button[type="submit"]');
      const originalContent = submitBtn.innerHTML;
      submitBtn.innerHTML = '<span>Sending...</span> <i class="fas fa-spinner fa-spin"></i>';
      submitBtn.disabled = true;

      try {
        // Simulate API call (replace with actual API endpoint)
        await simulateApiCall(formData);

        // Show success message
        showNotification("Message sent successfully! I will reply soon.", "success");

        // Reset form
        this.reset();
      } catch (error) {
        // Show error message
        showNotification("Sorry, an error occurred. Please try again.", "error");
      } finally {
        // Restore button
        submitBtn.innerHTML = originalContent;
        submitBtn.disabled = false;
      }
    });
  }

  // Form validation
  function validateForm(data) {
    // Email regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!data.name || data.name.length < 2) {
      showNotification("Name must be at least 2 characters", "error");
      return false;
    }

    if (!data.email || !emailRegex.test(data.email)) {
      showNotification("Invalid email address", "error");
      return false;
    }

    if (!data.subject || data.subject.length < 3) {
      showNotification("Subject must be at least 3 characters", "error");
      return false;
    }

    if (!data.message || data.message.length < 10) {
      showNotification("Message must be at least 10 characters", "error");
      return false;
    }

    return true;
  }

  // Simulate API call
  function simulateApiCall(data) {
    return new Promise((resolve) => {
      setTimeout(() => {
        console.log("Form data:", data);
        resolve({ success: true });
      }, 1500);
    });
  }

  // Show notification
  function showNotification(message, type = "success") {
    // Create notification element
    const notification = document.createElement("div");
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-${type === "success" ? "check-circle" : "exclamation-circle"}"></i>
                <span>${message}</span>
            </div>
        `;

    // Add styles
    notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === "success" ? "#10b981" : "#ef4444"};
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 5px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            z-index: 9999;
            animation: slideIn 0.3s ease;
            cursor: pointer;
        `;

    // Add animation keyframes if not exists
    if (!document.querySelector("#notification-styles")) {
      const style = document.createElement("style");
      style.id = "notification-styles";
      style.textContent = `
                @keyframes slideIn {
                    from {
                        transform: translateX(100%);
                        opacity: 0;
                    }
                    to {
                        transform: translateX(0);
                        opacity: 1;
                    }
                }
                @keyframes slideOut {
                    from {
                        transform: translateX(0);
                        opacity: 1;
                    }
                    to {
                        transform: translateX(100%);
                        opacity: 0;
                    }
                }
            `;
      document.head.appendChild(style);
    }

    // Add to body
    document.body.appendChild(notification);

    // Auto remove after 5 seconds
    setTimeout(() => {
      notification.style.animation = "slideOut 0.3s ease";
      setTimeout(() => {
        notification.remove();
      }, 300);
    }, 5000);

    // Remove on click
    notification.addEventListener("click", () => {
      notification.style.animation = "slideOut 0.3s ease";
      setTimeout(() => {
        notification.remove();
      }, 300);
    });
  }

  // Intersection Observer for animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe elements with animation class
  document.querySelectorAll(".skill-card, .portfolio-card, .contact-item").forEach((el) => {
    observer.observe(el);
  });

  // Preload images
  function preloadImages() {
    const images = document.querySelectorAll("img[data-src]");
    images.forEach((img) => {
      const src = img.getAttribute("data-src");
      if (src) {
        const newImg = new Image();
        newImg.src = src;
        newImg.onload = () => {
          img.src = src;
          img.removeAttribute("data-src");
        };
      }
    });
  }

  preloadImages();

  // Handle window resize
  let resizeTimer;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      // Close mobile menu on resize if screen becomes larger
      if (window.innerWidth > 768 && navMenu.classList.contains("active")) {
        navMenu.classList.remove("active");
        menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
        document.body.style.overflow = "";
      }
    }, 250);
  });
});
