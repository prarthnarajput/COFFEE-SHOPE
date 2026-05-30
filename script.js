const navLinks = document.querySelectorAll(".nav-menu .nav-link");
const menuclosebutton = document.querySelector("#manu-close-button");
const menuopenbutton = document.querySelector("#manu-open-button");

menuopenbutton.addEventListener("click",() => {
    //toggle mobile menu visibility
    document.body.classList.toggle("show-mobile-menu");
});

//close menu when the close button is clicked
menuclosebutton.addEventListener("click", () => menuopenbutton.click());


//close menu when the nav link is clicked
navLinks.forEach(link => {
  link.addEventListener("click",() => menuopenbutton.click());
});

// Initialize Swiper
const swiper = new Swiper('.slider-wrapper', {
  loop: true,
  grabCursor:true,
  spaceBetween:25,

  // If we need pagination
  pagination: {
    el: '.swiper-pagination',
    clickable:true,
    dynamicBullets:true,
  },

  // Navigation arrows
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

  // respponsive breakpoints
  breakpoints:{
    0:{
      slidesPerView:1
    },
    768:{
      slidesPerView:2
    },
    1024:{
      slidesPerView:3
    }
  }
});