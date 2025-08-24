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