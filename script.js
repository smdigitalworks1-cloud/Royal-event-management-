document.addEventListener('DOMContentLoaded', () => {

  // ===== STICKY NAVBAR =====
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // ===== MOBILE MENU =====
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const navMenu = document.getElementById('navMenu');

  mobileMenuBtn.addEventListener('click', () => {
    mobileMenuBtn.classList.toggle('active');
    navMenu.classList.toggle('active');
  });

  // Close menu on link click
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenuBtn.classList.remove('active');
      navMenu.classList.remove('active');
    });
  });

  // ===== SCROLL ANIMATIONS (REVEAL) =====
  const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');

  const revealOnScroll = () => {
    const windowHeight = window.innerHeight;
    const elementVisible = 100;

    revealElements.forEach(el => {
      const elementTop = el.getBoundingClientRect().top;
      if (elementTop < windowHeight - elementVisible) {
        el.classList.add('active');
      }
    });
  };

  window.addEventListener('scroll', revealOnScroll);
  revealOnScroll(); // trigger on load

  // ===== COUNTDOWN TIMER (Simulated) =====
  // For visual purpose on the urgency banner
  const timeBoxes = document.querySelectorAll('.time-box .number');
  if(timeBoxes.length === 3) {
    let days = 14, hours = 8, mins = 45;
    setInterval(() => {
      mins--;
      if(mins < 0) {
        mins = 59;
        hours--;
        if(hours < 0) {
          hours = 23;
          days--;
        }
      }
      timeBoxes[0].textContent = days.toString().padStart(2, '0');
      timeBoxes[1].textContent = hours.toString().padStart(2, '0');
      timeBoxes[2].textContent = mins.toString().padStart(2, '0');
    }, 60000);
  }

  // ===== SERVICES SLIDER =====
  const servTrack = document.getElementById('servTrack');
  const servPrev = document.getElementById('servPrev');
  const servNext = document.getElementById('servNext');
  
  if (servTrack && servPrev && servNext) {
    let currentServIndex = 0;
    
    function updateServSlider() {
      const card = servTrack.querySelector('.service-image-card');
      if (!card) return;
      const cardWidth = card.offsetWidth;
      const gap = 30; // gap from CSS
      const maxScroll = servTrack.scrollWidth - servTrack.parentElement.offsetWidth;
      
      let scrollAmount = currentServIndex * (cardWidth + gap);
      
      if (scrollAmount > maxScroll) scrollAmount = maxScroll;
      if (scrollAmount < 0) scrollAmount = 0;
      
      servTrack.style.transform = `translateX(-${scrollAmount}px)`;
    }

    servNext.addEventListener('click', () => {
      const trackWidth = servTrack.scrollWidth;
      const containerWidth = servTrack.parentElement.offsetWidth;
      const card = servTrack.querySelector('.service-image-card');
      if (!card) return;
      const itemWidth = card.offsetWidth + 30;
      
      const maxIndex = Math.ceil((trackWidth - containerWidth) / itemWidth);
      
      if (currentServIndex < maxIndex) {
        currentServIndex++;
        updateServSlider();
      }
    });

    servPrev.addEventListener('click', () => {
      if (currentServIndex > 0) {
        currentServIndex--;
        updateServSlider();
      }
    });

    window.addEventListener('resize', updateServSlider);
  }

  // ===== TESTIMONIAL SLIDER =====
  const track = document.getElementById('testiTrack');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  let currentSlide = 0;
  const totalSlides = document.querySelectorAll('.testi-slide').length;

  function updateSlider() {
    track.style.transform = `translateX(-${currentSlide * 100}%)`;
  }

  nextBtn.addEventListener('click', () => {
    currentSlide = (currentSlide + 1) % totalSlides;
    updateSlider();
  });

  prevBtn.addEventListener('click', () => {
    currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
    updateSlider();
  });

  // Auto slide
  setInterval(() => {
    currentSlide = (currentSlide + 1) % totalSlides;
    updateSlider();
  }, 5000);

  // ===== BOOKING FORM VALIDATION =====
  const form = document.getElementById('bookingForm');
  
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('bName').value;
      const phone = document.getElementById('bPhone').value;
      const type = document.getElementById('bType').value;
      const date = document.getElementById('bDate').value;
      const budget = document.getElementById('bBudget').value;
      const loc = document.getElementById('bLoc').value;
      
      if(!name || !phone || !type || !date || !budget || !loc) {
        alert("Please fill in all required fields marked with *");
        return;
      }

      const btn = form.querySelector('.submit-btn');
      btn.textContent = "Processing...";
      btn.disabled = true;

      // Simulate API call
      setTimeout(() => {
        form.style.display = 'none';
        const successMsg = document.getElementById('formSuccess');
        if (successMsg) successMsg.classList.remove('hidden');
      }, 1500);
    });
  }

  // ===== MODAL AUTO-POPUP =====
  const modalOverlay = document.getElementById('modalOverlay');
  const modalClose = document.getElementById('modalClose');
  const popupForm = document.getElementById('popupBookingForm');

  // Show modal after 3 seconds
  setTimeout(() => {
    // Only show if the user hasn't already scrolled deep or interacted much? 
    // Usually simple timer is what's requested.
    if (modalOverlay) {
      modalOverlay.classList.add('active');
    }
  }, 3000);

  if (modalClose) {
    modalClose.addEventListener('click', () => {
      modalOverlay.classList.remove('active');
    });
  }

  // Close on outside click
  window.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
      modalOverlay.classList.remove('active');
    }
  });

  if (popupForm) {
    popupForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('pName').value;
      const phone = document.getElementById('pPhone').value;
      const type = document.getElementById('pType').value;
      const date = document.getElementById('pDate').value;
      const budget = document.getElementById('pBudget').value;
      const loc = document.getElementById('pLoc').value;

      if (!name || !phone || !type || !date || !budget || !loc) {
        alert("Please fill in all required fields marked with *");
        return;
      }

      const btn = popupForm.querySelector('.submit-btn');
      btn.textContent = "Processing...";
      btn.disabled = true;

      setTimeout(() => {
        popupForm.style.display = 'none';
        const successMsg = document.getElementById('popupSuccess');
        if (successMsg) successMsg.classList.remove('hidden');
        
        setTimeout(() => {
          modalOverlay.classList.remove('active');
        }, 3000);
      }, 1500);
    });
  }

  // ===== SMOOTH SCROLLING =====
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if(targetId === '#') return;
      
      const target = document.querySelector(targetId);
      if(target) {
        e.preventDefault();
        target.scrollIntoView({
          behavior: 'smooth'
        });
      }
    });
  });

});
