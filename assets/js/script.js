// Travel Arrangers Uniglobe - Main JavaScript

$(document).ready(function () {
  // ==========================================
  // MOBILE MENU TOGGLE
  // ==========================================
  // Create overlay if it doesn't exist
  if ($(".mobile-menu-overlay").length === 0) {
    $("body").append('<div class="mobile-menu-overlay"></div>');
  }

  $("#mobile-menu-btn").click(function () {
    $("#mobile-menu").toggleClass("active");
    $(".mobile-menu-overlay").toggleClass("active");
    $("body").toggleClass("menu-open");

    const icon = $(this).find("i");
    if ($("#mobile-menu").hasClass("active")) {
      icon.removeClass("fa-bars").addClass("fa-times");
    } else {
      icon.removeClass("fa-times").addClass("fa-bars");
    }
  });

  // Close mobile menu when clicking overlay
  $(".mobile-menu-overlay").click(function () {
    $("#mobile-menu").removeClass("active");
    $(".mobile-menu-overlay").removeClass("active");
    $("body").removeClass("menu-open");
    $("#mobile-menu-btn i").removeClass("fa-times").addClass("fa-bars");
  });

  // Close mobile menu when clicking a link (if not a dropdown toggle)
  $("#mobile-menu a").click(function (e) {
    if (!$(this).parent().hasClass("mobile-nav-item")) {
      $("#mobile-menu").removeClass("active");
      $(".mobile-menu-overlay").removeClass("active");
      $("body").removeClass("menu-open");
      $("#mobile-menu-btn i").removeClass("fa-times").addClass("fa-bars");
    }
  });

  // Mobile Dropdown Accordion
  $(".mobile-nav-item > a").click(function (e) {
    e.preventDefault();
    const parent = $(this).parent();
    const wasActive = parent.hasClass("active");

    // Close other dropdowns
    $(".mobile-nav-item").removeClass("active");

    if (!wasActive) {
      parent.addClass("active");
    }
  });

  // ==========================================
  // NAVBAR SCROLL EFFECT
  // ==========================================
  $(window).scroll(function () {
    if ($(this).scrollTop() > 50) {
      $(".navbar").addClass("scrolled");
    } else {
      $(".navbar").removeClass("scrolled");
    }
  });

  // ==========================================
  // HERO SLIDER
  // ==========================================
  let currentSlide = 0;
  const slides = $(".slide");
  const dots = $(".slider-dot");
  const totalSlides = slides.length;

  // Function to show specific slide
  function showSlide(index) {
    slides.removeClass("active");
    dots.removeClass("active");

    $(slides[index]).addClass("active");
    $(dots[index]).addClass("active");
  }

  // Function to go to next slide
  function nextSlide() {
    currentSlide = (currentSlide + 1) % totalSlides;
    showSlide(currentSlide);
  }

  // Function to go to previous slide
  function prevSlide() {
    currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
    showSlide(currentSlide);
  }

  // Auto-advance slides every 5 seconds
  let slideInterval = setInterval(nextSlide, 5000);

  // Manual slide control with dots
  dots.click(function () {
    clearInterval(slideInterval);
    currentSlide = $(this).data("slide");
    showSlide(currentSlide);
    slideInterval = setInterval(nextSlide, 5000);
  });

  // Pause slider on hover
  $(".hero-slider").hover(
    function () {
      clearInterval(slideInterval);
    },
    function () {
      slideInterval = setInterval(nextSlide, 5000);
    }
  );

  // Initialize first slide
  showSlide(0);

  // ==========================================
  // SMOOTH SCROLLING FOR ANCHOR LINKS
  // ==========================================
  $('a[href^="#"]').click(function (e) {
    const target = $(this.hash);

    if (target.length) {
      e.preventDefault();

      $("html, body").animate(
        {
          scrollTop: target.offset().top - 80,
        },
        800,
        "swing"
      );
    }
  });

  // ==========================================
  // SCROLL ANIMATIONS
  // ==========================================
  function checkScroll() {
    $(".fade-in").each(function () {
      const elementTop = $(this).offset().top;
      const viewportBottom = $(window).scrollTop() + $(window).height();

      if (elementTop < viewportBottom - 100) {
        $(this).addClass("visible");
      }
    });
  }

  // Add fade-in class to elements
  $(".feature-card, .service-card").addClass("fade-in");

  // Check on scroll
  $(window).scroll(checkScroll);

  // Check on page load
  checkScroll();

  // ==========================================
  // DROPDOWN MENU MOBILE FUNCTIONALITY
  // ==========================================
  $(".mobile-menu .has-dropdown > a").click(function (e) {
    if (window.innerWidth <= 768) {
      e.preventDefault();
      $(this).next(".dropdown-submenu").slideToggle(300);
      $(this).find(".dropdown-icon").toggleClass("rotate");
    }
  });

  // ==========================================
  // FORM VALIDATION (if you add a contact form)
  // ==========================================
  $("#contact-form").submit(function (e) {
    e.preventDefault();

    let isValid = true;
    const name = $("#name").val().trim();
    const email = $("#email").val().trim();
    const message = $("#message").val().trim();

    // Clear previous errors
    $(".error-message").remove();

    // Validate name
    if (name === "") {
      $("#name").after(
        '<span class="error-message" style="color: red; font-size: 0.875rem;">Please enter your name</span>'
      );
      isValid = false;
    }

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email === "") {
      $("#email").after(
        '<span class="error-message" style="color: red; font-size: 0.875rem;">Please enter your email</span>'
      );
      isValid = false;
    } else if (!emailRegex.test(email)) {
      $("#email").after(
        '<span class="error-message" style="color: red; font-size: 0.875rem;">Please enter a valid email</span>'
      );
      isValid = false;
    }

    // Validate message
    if (message === "") {
      $("#message").after(
        '<span class="error-message" style="color: red; font-size: 0.875rem;">Please enter a message</span>'
      );
      isValid = false;
    }

    if (isValid) {
      // Submit form (you can add AJAX submission here)
      alert("Thank you for your message! We will get back to you soon.");
      this.reset();
    }
  });

  // ==========================================
  // BACK TO TOP BUTTON
  // ==========================================
  // Create back to top button
  $("body").append(
    '<button id="back-to-top" style="display: none; position: fixed; bottom: 20px; left: 20px; background: #4fc3b3; color: white; border: none; border-radius: 50%; width: 50px; height: 50px; font-size: 1.5rem; cursor: pointer; z-index: 999; box-shadow: 0 4px 12px rgba(0,0,0,0.2); transition: all 0.3s;"><i class="fas fa-arrow-up"></i></button>'
  );

  $("body").append(
    '<span style="position: fixed; bottom: 20px; right: 20px; cursor: pointer; z-index: 999;"><a href="https://wa.me/9052679262?text=Hello! I have a Question" target="_blank"><img src="assets/img/whatsapp.gif" width="60" alt="whatsapp.gif"></a></span>'
  );

  // Show/hide back to top button
  $(window).scroll(function () {
    if ($(this).scrollTop() > 300) {
      $("#back-to-top").fadeIn();
    } else {
      $("#back-to-top").fadeOut();
    }
  });

  // Scroll to top when clicked
  $("#back-to-top").click(function () {
    $("html, body").animate(
      {
        scrollTop: 0,
      },
      600
    );
  });

  // Hover effect for back to top button
  $("#back-to-top").hover(
    function () {
      $(this).css("background", "#3da89a");
    },
    function () {
      $(this).css("background", "#4fc3b3");
    }
  );

  // ==========================================
  // COUNTER ANIMATION (for stats if you add them)
  // ==========================================
  function animateCounter() {
    $(".counter").each(function () {
      const $this = $(this);
      const countTo = $this.attr("data-count");

      $({ countNum: $this.text() }).animate(
        {
          countNum: countTo,
        },
        {
          duration: 2000,
          easing: "linear",
          step: function () {
            $this.text(Math.floor(this.countNum));
          },
          complete: function () {
            $this.text(this.countNum);
          },
        }
      );
    });
  }

  // Trigger counter animation when visible
  let counterAnimated = false;
  $(window).scroll(function () {
    if (!counterAnimated) {
      const counterSection = $(".counter-section");
      if (counterSection.length) {
        const counterTop = counterSection.offset().top;
        const viewportBottom = $(window).scrollTop() + $(window).height();

        if (counterTop < viewportBottom - 100) {
          animateCounter();
          counterAnimated = true;
        }
      }
    }
  });

  // ==========================================
  // LAZY LOADING IMAGES (optional)
  // ==========================================
  function lazyLoadImages() {
    const images = document.querySelectorAll("img[data-src]");

    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.removeAttribute("data-src");
          observer.unobserve(img);
        }
      });
    });

    images.forEach((img) => imageObserver.observe(img));
  }

  // Call lazy load if needed
  // lazyLoadImages();

  // ==========================================
  // PARALLAX EFFECT FOR HERO (optional)
  // ==========================================
  $(window).scroll(function () {
    const scrolled = $(window).scrollTop();
    $(".hero-slider").css("transform", "translateY(" + scrolled * 0.5 + "px)");
  });

  // ==========================================
  // SERVICE CARDS HOVER EFFECT
  // ==========================================
  $(".service-card").hover(
    function () {
      $(this).find(".service-content").css({
        transform: "translateY(-10px)",
        transition: "transform 0.3s ease",
      });
    },
    function () {
      $(this).find(".service-content").css("transform", "translateY(0)");
    }
  );

  // ==========================================
  // FEATURE CARDS STAGGER ANIMATION
  // ==========================================
  function staggerAnimation() {
    $(".feature-card").each(function (index) {
      $(this).css({
        "animation-delay": index * 0.1 + "s",
      });
    });
  }

  staggerAnimation();

  // ==========================================
  // CONSOLE WELCOME MESSAGE
  // ==========================================
  console.log(
    "%c Welcome to Travel Arrangers Uniglobe! ",
    "background: #1e3a5f; color: #4fc3b3; font-size: 16px; padding: 10px;"
  );
  console.log(
    "%c Your trusted travel partner for every journey ",
    "color: #1e3a5f; font-size: 12px;"
  );

  // ==========================================
  // WINDOW RESIZE HANDLER
  // ==========================================
  let resizeTimer;
  $(window).resize(function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      // Close mobile menu on resize to desktop
      if (window.innerWidth > 768) {
        $("#mobile-menu").removeClass("active");
        $("#mobile-menu-btn i").removeClass("fa-times").addClass("fa-bars");
      }
    }, 250);
  });
});

// ==========================================
// VANILLA JAVASCRIPT FUNCTIONS (without jQuery)
// ==========================================

// Page Load Animation
window.addEventListener("load", function () {
  document.body.classList.add("loaded");
});

// Prevent right-click on images (optional, for image protection)
// document.addEventListener('contextmenu', function(e) {
//     if (e.target.tagName === 'IMG') {
//         e.preventDefault();
//     }
// });

// Cookie Consent (optional)
function showCookieConsent() {
  const cookieConsent = document.getElementById("cookie-consent");
  if (cookieConsent && !localStorage.getItem("cookieConsent")) {
    cookieConsent.style.display = "block";
  }
}

function acceptCookies() {
  localStorage.setItem("cookieConsent", "true");
  document.getElementById("cookie-consent").style.display = "none";
}

// Check if user has accepted cookies
// setTimeout(showCookieConsent, 2000);
