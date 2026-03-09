// Auto-update year
document.getElementById("year").textContent = new Date().getFullYear();

// Scroll animations
const faders = document.querySelectorAll('.about-section, .skills span, .projects-section, .card, .experience-section, .exp-card, .contact-section');
const appearOptions = { threshold:0.2 };
const appearOnScroll = new IntersectionObserver(function(entries, observer){
  entries.forEach(entry=>{
    if(!entry.isIntersecting) return;
    entry.target.classList.add('visible');
    observer.unobserve(entry.target);
  });
}, appearOptions);

faders.forEach(fader => appearOnScroll.observe(fader));
