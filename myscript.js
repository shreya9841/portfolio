document.addEventListener("DOMContentLoaded", () => {
  const sections = document.querySelectorAll("section");
  const navLinks = document.querySelectorAll("nav ul li a");
  const topLink = document.querySelector(".top-link");

  // Select the button with the class 'btn'
document.querySelector('.btn').addEventListener('click', () => {
  // Open your resume PDF in a new tab
  window.open('Shreya_CV.pdf', '_blank');
});


  // Smooth scroll to the top when clicking "Shreya's Portfolio"
  topLink.addEventListener("click", (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });

  // Smooth scroll to each section when clicking on a navbar link
  navLinks.forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const targetId = link.getAttribute("href").substring(1);
      const targetSection = document.getElementById(targetId);

      const offsetTop = targetId === "home" ? 0 : targetSection.offsetTop - 80;

      window.scrollTo({
        top: offsetTop,
        behavior: "smooth"
      });
    });
  });

  // Highlight the active navbar link based on scroll position
  window.addEventListener("scroll", () => {
    let currentSection = "";

    sections.forEach(section => {
      const sectionTop = section.offsetTop - 85;  
      const sectionBottom = sectionTop + section.offsetHeight;

      // Detecting if the user is at the bottom of the page
      if (window.innerHeight + window.scrollY >= document.body.offsetHeight) {
        currentSection = "contact";
      } else if (scrollY >= sectionTop && scrollY < sectionBottom) {
        currentSection = section.getAttribute("id");
      }
    });

    navLinks.forEach(link => {
      link.classList.remove("active");
      if (link.getAttribute("href").substring(1) === currentSection) {
        link.classList.add("active");
      }
    });
  });
});
