document.addEventListener('DOMContentLoaded', function () {
  const toggle = document.getElementById('mobileToggle');
  const menu = document.getElementById('menuList');

  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      menu.classList.toggle('show');
    });
  }

  // === AOS ===
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 800,
      once: true,
      easing: 'ease-out-cubic'
    });
  }

  // === MOBILE SMOOTH SCROLL ===
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        if (menu) menu.classList.remove('show');
        window.scrollTo({
          top: target.offsetTop - 80,
          behavior: 'smooth'
        });
      }
    });
  });

  // === GALERI SLIDESHOW ===
  const slides = document.querySelectorAll('.galeri-dinamis .slide');
  const dots = document.querySelectorAll('.galeri-dinamis .dot');
  let slideInterval;

  if (slides.length > 0 && dots.length > 0) {
    let currentSlideIndex = 0;
    const totalSlides = slides.length;

    function showSlide(index) {
      slides.forEach(s => s.classList.remove('active'));
      dots.forEach(d => d.classList.remove('active'));
      slides[index].classList.add('active');
      dots[index].classList.add('active');
      currentSlideIndex = index;
    }

    function nextSlide() {
      currentSlideIndex = (currentSlideIndex + 1) % totalSlides;
      showSlide(currentSlideIndex);
    }

    showSlide(0);
    slideInterval = setInterval(nextSlide, 5000);

    dots.forEach((dot, index) => {
      dot.addEventListener('click', () => {
        clearInterval(slideInterval);
        showSlide(index);
        slideInterval = setInterval(nextSlide, 5000);
      });
    });
  }

  // === tsParticles (TERPISAH DARI GALERI) ===
  const particlesContainer = document.getElementById('particles-js');
  if (particlesContainer && typeof tsParticles !== 'undefined') {
    tsParticles.load({
      id: "particles-js",
      options: {
        fpsLimit: 60,
        particles: {
          number: { value: 80, density: { enable: true, value_area: 800 } },
          color: { value: "#1e3a8a" },
          shape: { type: "circle" },
          opacity: { value: 0.2, random: true },
          size: { value: 2, random: true },
          move: {
            enable: true,
            speed: 1,
            direction: "none",
            random: true,
            straight: false,
            out_mode: "out"
          }
        },
        interactivity: {
          detect_on: "canvas",
          events: {
            onhover: { enable: true, mode: "repulse" },
            onclick: { enable: true, mode: "push" },
            resize: true
          }
        },
        retina_detect: true
      }
    });
  }
});