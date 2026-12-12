
// ============================
// MOBILE NAVIGATION
// ============================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
  const isOpen = navLinks.classList.toggle("show");

  menuToggle.textContent = isOpen ? "✕" : "☰";
  menuToggle.setAttribute("aria-expanded", isOpen);
});


// Tutup menu ketika link diklik

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", function () {
    navLinks.classList.remove("show");

    menuToggle.textContent = "☰";
    menuToggle.setAttribute("aria-expanded", "false");
  });
});


// ============================
// SCROLL ANIMATION
// ============================

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

  const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        entry.target.classList.add("active");

        observer.unobserve(entry.target);

      }

    });

  }, {
    threshold: 0.12
  });

  revealElements.forEach(element => {
    observer.observe(element);
  });

} else {

  revealElements.forEach(element => {
    element.classList.add("active");
  });

}


// ============================
// AUTOMATIC COPYRIGHT YEAR
// ============================

const yearElement = document.getElementById("year");

yearElement.textContent = new Date().getFullYear();


// ============================
// IMAGE ERROR HANDLING
// ============================

document.querySelectorAll("img").forEach(img => {

  img.addEventListener("error", function () {

    this.alt = "Foto belum tersedia. Silakan periksa file JPEG.";

    this.classList.add("image-error");

  });

});
