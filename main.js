document.addEventListener('DOMContentLoaded', () => {
  // 1. Nav background on scroll (rAF-throttled for performance)
  const nav = document.getElementById('nav');
  let ticking = false;
  
  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        nav.classList.toggle('scrolled', window.scrollY > 40);
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });

  // 2. Smooth Scroll Reveal Animations
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15 // Triggers when 15% of the element is visible
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target); // Stop observing once it's visible
      }
    });
  }, observerOptions);

  document.querySelectorAll('.fade-up').forEach(el => {
    observer.observe(el);
  });

  // 3. Reservation Form - Client-side confirmation stub
  const form = document.getElementById('reserveForm');
  const confirmMsg = document.getElementById('confirmMsg');
  
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('name').value.trim() || 'Guest';
      const date = document.getElementById('date').value;
      const time = document.getElementById('time').value;
      const party = document.getElementById('party').value;
      
      document.getElementById('confirmName').textContent = `${name}, table for ${party}`;
      
      const dateStr = date ? new Date(`${date}T00:00:00`).toLocaleDateString(undefined, { 
        month: 'short', day: 'numeric', year: 'numeric' 
      }) : '';
      const timeStr = time ? ` at ${time}` : '';
      
      document.getElementById('confirmDetails').textContent = `${dateStr}${timeStr}`;
      
      form.classList.add('hide');
      confirmMsg.classList.add('show');
    });
  }
});