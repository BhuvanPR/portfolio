// Mobile menu toggle
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

// ===== Mobile Navbar Toggle =====
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

// ===== Smooth Scroll =====
document.querySelectorAll('.nav-links a').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    target.scrollIntoView({ behavior: 'smooth' });
    navLinks.classList.remove('active'); // close mobile menu after click
  });
});

// ===== Scroll Reveal Animations =====
const sections = document.querySelectorAll('section');
const profilePic = document.querySelector('.profile-pic'); // select your photo

const revealOptions = {
  threshold: 0.2,
};

const revealOnScroll = new IntersectionObserver(function(entries, observer) {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;

    // Reveal each section
    entry.target.classList.add('show-section');

    // Reveal profile picture when About section appears
    if (entry.target.id === 'about' && profilePic) {
      profilePic.classList.add('show');
    }

    observer.unobserve(entry.target);
  });
}, revealOptions);

sections.forEach(section => {
  section.classList.add('hidden-section');
  revealOnScroll.observe(section);
});

// ===== Active Navbar Highlight =====
const navItems = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (scrollY >= sectionTop - sectionHeight / 3) {
      current = section.getAttribute('id');
    }
  });

  navItems.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
});

