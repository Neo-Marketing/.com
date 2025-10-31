// Basic interactions: nav toggle, smooth scroll, theme toggle, testimonials slider, contact form handler

document.addEventListener('DOMContentLoaded', function(){
  // set year
  const yearEl = document.getElementById('year'); if(yearEl) yearEl.textContent = new Date().getFullYear();

  // NAV TOGGLE
  const navToggle = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');
  if(navToggle){
    navToggle.addEventListener('click', ()=>{
      navLinks.classList.toggle('open');
    });
  }

  // SMOOTH SCROLL for internal links
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', function(e){
      const target = document.querySelector(this.getAttribute('href'));
      if(target){
        e.preventDefault();
        target.scrollIntoView({behavior:'smooth',block:'start'});
        navLinks.classList.remove('open');
      }
    });
  });

  // THEME TOGGLE
  const themeToggle = document.getElementById('theme-toggle');
  const htmlEl = document.documentElement;
  // Try to use saved preference
  if(localStorage.getItem('neo-theme') === 'light') document.body.classList.add('light-mode');
  themeToggle && themeToggle.addEventListener('click', ()=>{
    document.body.classList.toggle('light-mode');
    const active = document.body.classList.contains('light-mode') ? 'light' : 'dark';
    localStorage.setItem('neo-theme', active);
    themeToggle.textContent = active === 'light' ? '☀️' : '🌙';
  });

  // Testimonials slider (simple)
  const testiItems = document.querySelectorAll('.testi-item');
  let testiIndex = 0;
  setInterval(()=>{
    testiItems[testiIndex].classList.remove('active');
    testiIndex = (testiIndex + 1) % testiItems.length;
    testiItems[testiIndex].classList.add('active');
  }, 4500);

  // Contact form: build a mailto as fallback
  const contactForm = document.getElementById('contactForm');
  if(contactForm){
    contactForm.addEventListener('submit', function(e){
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();

      // Build mailto
      const subject = encodeURIComponent('استفسار من موقع Neo Marketing — ' + name);
      const body = encodeURIComponent(`الاسم: ${name}\nالبريد: ${email}\n\n${message}`);
      window.location.href = `mailto:ahmed79eg@gmail.com?subject=${subject}&body=${body}`;
    });
  }

});
