// Typewriter effect (slow)
const text = "I'm Thant Zin Oo, a Web Developer.";
const target = document.getElementById('typed');
const cursor = document.querySelector('.cursor');
let idx = 0;
const speed = 120; // ms per char (slow feel)

function typeWriter() {
  if (!target) return;
  if (idx < text.length) {
    target.textContent += text.charAt(idx);
    idx++;
    setTimeout(typeWriter, speed);
  } else {
    cursor.style.opacity = '1';
    // optional small pause, then remove cursor after 2s
    setTimeout(()=>{ cursor.style.opacity='0'; }, 2000);
  }
}

window.addEventListener('DOMContentLoaded', () => {
  // start typewriter with a short delay
  setTimeout(typeWriter, 600);

  // Reveal on scroll for elements with class 'reveal'
  const revealEls = document.querySelectorAll('.reveal');
  const revealOnScroll = () => {
    const triggerBottom = window.innerHeight * 0.9;
    revealEls.forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < triggerBottom) {
        el.classList.add('visible');
      }
    });
  };
  revealOnScroll();
  window.addEventListener('scroll', revealOnScroll);

  // contact form submit
  document.getElementById('contact-form')?.addEventListener('submit', function(e){
    e.preventDefault();
    alert('Thank you — your message has been sent!');
    this.reset();
  });

  // nav active highlight based on filename
  const links = document.querySelectorAll('.nav-links a');
  links.forEach(a => {
    const href = a.getAttribute('href');
    const page = location.pathname.split('/').pop() || 'index.html';
    if (href === page) a.classList.add('active');
  });
});
