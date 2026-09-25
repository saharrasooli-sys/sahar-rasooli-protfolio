document.addEventListener('DOMContentLoaded', () => {

  // 1. Interactive Flip Cards (Touch support for mobile devices)
  const flipCards = document.querySelectorAll('.flip-card');
  flipCards.forEach(card => {
    card.addEventListener('click', (e) => {
      // Don't flip card if clicking an explicit website link inside back side
      if (e.target.tagName === 'A' || e.target.parentElement.tagName === 'A') return;
      card.classList.toggle('is-flipped');
    });
  });

  // 2. Dynamic Scroll Navigation Highlighting
  const navLinks = document.querySelectorAll('.nav-links a');
  const sections = document.querySelectorAll('section');

  window.addEventListener('scroll', () => {
    let currentSection = '';

    sections.forEach(section => {
      const sectionTop = section.offsetTop - 150;
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        currentSection = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSection}`) {
        link.classList.add('active');
      }
    });
  });

  // 3. Smooth Scroll-In Animations
  const observerOptions = {
    threshold: 0.1
  };

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);

  // IMPORTANT: exclude .flip-card-front / .flip-card-back even though they
  // carry the .glass-card class — those two elements already have their own
  // CSS transform (rotateY 180deg) that makes the flip work. If this script
  // sets an inline `style.transform` on them too, the inline style wins over
  // the CSS class and silently breaks the flip animation (cards go blank on
  // hover). Only animate the outer .flip-card container and plain glass cards.
  const elementsToReveal = document.querySelectorAll('.glass-card:not(.flip-card-front):not(.flip-card-back), .flip-card');
  elementsToReveal.forEach((el, index) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(25px)';
    el.style.transition = `opacity 0.6s ease ${index * 0.04}s, transform 0.6s ease ${index * 0.04}s`;
    revealObserver.observe(el);
  });

});