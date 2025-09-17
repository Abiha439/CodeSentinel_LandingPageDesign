document.addEventListener("DOMContentLoaded", () => {
  const links = document.querySelectorAll('a[href^="#"]');
  const navLinks = document.querySelector(".nav-links");
const hamburger = document.querySelector(".hamburger");

  
  links.forEach(link => {
    const href = link.getAttribute("href");

    // Only scroll if href is longer than 1 (so we ignore "#")
    if (href.length > 1) {
      link.addEventListener("click", function(e) {
        e.preventDefault(); // stop default jump
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({ behavior: "smooth" }); // smooth scroll
        }
      });
    }
  });
});

  // Hamburger menu toggle
  hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });



