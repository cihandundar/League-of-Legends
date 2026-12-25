// mega - menu
const navLogo = document.querySelector(".nav__logo__container");
const megaMenu = document.querySelector(".nav__mega__container");

navLogo.addEventListener("click", () => {
  navLogo.classList.toggle("active");
  megaMenu.classList.toggle("active");
});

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

// media - hamburger - menu
const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav__menu");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  navMenu.classList.toggle("active");
});

document.querySelectorAll(".nav-item").forEach((n) => {
  n.addEventListener("click", () => {
    hamburger.classList.remove("active");
    navMenu.classList.remove("active");
  });
});

// mega - menu - media - accordion
const faqs = document.querySelectorAll(".faq");

faqs.forEach((faq) => {
  faq.addEventListener("click", () => {
    faq.classList.toggle("active");
  });
});


// game - mode - navigation
const gameModes = [
  {
    video: "images/summonersriftvideo-1.mp4",
    title: "THE MOST POPULAR GAME MODE",
    text: "Clear your lane, dive into epic 5v5 team fights, and destroy the enemy nexus before they destroy yours.",
  },
  {
    video: "images/howlingabyss.mp4",
    title: "ALL RANDOM, ALL MID",
    text: "Battle across an icy bridge as your team of random champions charge toward the enemy Nexus in this chaotically fun 5v5 game mode.",
  },
  {
    video: "images/teamfighttactics.mp4",
    title: "A FREE-FOR-ALL WAR FOR SUPREMACY",
    text: "Assemble a squad of champions that battle on your behalf. Outlast all seven of your opponents and become the last person standing.",
  },
];
const modeBtns = document.querySelectorAll(".game__navigation__container");
const modeVideo = document.querySelector(".game__video video");
const modeTitle = document.querySelector(".game__container__center__text h3");
const modeText = document.querySelector(".game__container__center__text p");

modeBtns.forEach((btn, i) => {
  btn.classList.toggle("active", i === 0);
  btn.addEventListener("click", () => {
    modeBtns.forEach((other) => other.classList.remove("active"));
    btn.classList.add("active");
    modeVideo.src = gameModes[i].video;
    modeTitle.textContent = gameModes[i].title;
    modeText.textContent = gameModes[i].text;
  });
});
