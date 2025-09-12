let lastScrollY = window.scrollY;
const header = document.getElementById("mainHeader");

window.addEventListener("scroll", () => {
  if (window.scrollY > lastScrollY) {
    // scrolling down → hide header
    header.classList.add("hidden");
  } else {
    // scrolling up → show header
    header.classList.remove("hidden");
  }
  lastScrollY = window.scrollY;
});





let slides = document.querySelectorAll(".slideshow img");
let current = 0;
let slideInterval = setInterval(changeSlide, 5000);

const dots = document.querySelectorAll('.slideshow-dot');
function updateDots() {
  dots.forEach((dot, idx) => {
    dot.classList.toggle('active', idx === current);
  });
}
dots.forEach((dot, idx) => {
  dot.addEventListener('click', () => {
    clearInterval(slideInterval);
    slides[current].classList.remove("active");
    current = idx;
    slides[current].classList.add("active");
    updateDots();
  });
});

function changeSlide(next = true) {
  slides[current].classList.remove("active");
  if (next) {
    current = (current + 1) % slides.length;
  } else {
    current = (current - 1 + slides.length) % slides.length;
  }
  slides[current].classList.add("active");
  updateDots();
}
updateDots();

