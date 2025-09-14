let lastScrollY = window.scrollY;
const header = document.getElementById("mainHeader");

window.addEventListener("scroll", () => {
  if (window.scrollY > lastScrollY) {
    header.classList.add("hidden");
  } else {
    header.classList.remove("hidden");
  }
  lastScrollY = window.scrollY;
});

// ===============================
// Slideshow
// ===============================
let slides = document.querySelectorAll(".slideshow img");
let current = 0;
let slideInterval = setInterval(() => changeSlide(true), 5000);

const dots = document.querySelectorAll(".slideshow-dot");
function updateDots() {
  dots.forEach((dot, idx) => {
    dot.classList.toggle("active", idx === current);
  });
}
dots.forEach((dot, idx) => {
  dot.addEventListener("click", () => {
    clearInterval(slideInterval);
    slides[current].classList.remove("active");
    current = idx;
    slides[current].classList.add("active");
    updateDots();
    slideInterval = setInterval(() => changeSlide(true), 5000); // restart autoplay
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

// ===============================
// Prev / Next Buttons
// ===============================
const prevBtn = document.querySelector(".slideshow .prev");
const nextBtn = document.querySelector(".slideshow .next");

prevBtn.addEventListener("click", () => {
  clearInterval(slideInterval);
  changeSlide(false);
  slideInterval = setInterval(() => changeSlide(true), 5000);
});

nextBtn.addEventListener("click", () => {
  clearInterval(slideInterval);
  changeSlide(true);
  slideInterval = setInterval(() => changeSlide(true), 5000);
});

// Init
updateDots();
