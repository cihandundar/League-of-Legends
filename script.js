// hero  - slider - navigation

const btns = document.querySelectorAll(".navigation__col");
const slideVideo = document.querySelectorAll(".slider__video");
const slides = document.querySelectorAll(".slider__right__image");

let sliderNav = function (manual) {
  btns.forEach((btn) => {
    btn.classList.remove("active");
  });

  slideVideo.forEach((slideVideo) => {
    slideVideo.classList.remove("active");
  });

  slides.forEach((slides) => {
    slides.classList.remove("active");
  });

  btns[manual].classList.add("active");
  slideVideo[manual].classList.add("active");
  slides[manual].classList.add("active");
};

btns.forEach((btn, i) => {
  btn.addEventListener("click", () => {
    sliderNav(i);
  });
});

// mobil menü
const menuBtn = document.querySelector(".k-menu-btn");
const kNav = document.querySelector(".k-nav");

const setMenu = (open) => {
  kNav.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", String(open));
  menuBtn.textContent = open ? "Kapat" : "Menü";
};

menuBtn.addEventListener("click", () => {
  setMenu(!kNav.classList.contains("open"));
});

kNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setMenu(false));
});
