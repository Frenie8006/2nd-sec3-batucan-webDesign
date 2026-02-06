'use strict';

// Styling part of section hero
const dotBTN1 = document.querySelector('.btn--1-call');
const dotBTN2 = document.querySelector('.btn--2-call');
const dotBTN3 = document.querySelector('.btn--3-call');
const changeImage = document.querySelector('.section-hero');

dotBTN1.addEventListener('click', function () {
  dotBTN1.classList.add('dot-btn-active');
  dotBTN2.classList.remove('dot-btn-active');
  dotBTN3.classList.remove('dot-btn-active');
});

dotBTN2.addEventListener('click', function () {
  dotBTN2.classList.add('dot-btn-active');
  dotBTN1.classList.remove('dot-btn-active');
  dotBTN3.classList.remove('dot-btn-active');
});

dotBTN3.addEventListener('click', function () {
  dotBTN3.classList.add('dot-btn-active');
  dotBTN1.classList.remove('dot-btn-active');
  dotBTN2.classList.remove('dot-btn-active');
});

const menuIcon = document.querySelector('.menu');

menuIcon.addEventListener('click', function () {
  document.querySelector('.nav').classList.toggle('toggle-off');
});

const closeIcon = document.querySelector('.close-menu');

closeIcon.addEventListener('click', function () {
  document.querySelector('.nav').classList.toggle('toggle-off');
});

////////// Scrolling

// Event delegation
document.querySelector('.nav').addEventListener('click', function (e) {
  e.preventDefault();

  // console.log(e.target);

  // Mathcing strategy
  if (e.target.classList.contains('nav-link')) {
    const id = e.target.getAttribute('href');
    document.querySelector(id).scrollIntoView({ behavior: 'smooth' });
  }
});

///////// Sticky Navigation

const nav = document.querySelector('.nav');
const section2 = document.querySelector('#section--2');

const initialCoords = section2.getBoundingClientRect();
// console.log(initialCoords);

window.addEventListener('scroll', function () {
  // console.log(window.scrollY);

  if (window.scrollY > initialCoords.top) nav.classList.add('sticky');
  else nav.classList.remove('sticky');
});

// More advanced sticky navigation
// const stickyNav = function (entries) {
//   const [entry] = entries;
//   console.log(entry);

//   if (entry.isIntersecting) {
//     nav.classList.add('sticky');
//   } else {
//     nav.classList.remove('sticky');
//   }
// };

// const stickyObserver = new IntersectionObserver(stickyNav, {
//   root: null,
//   threshold: 1,
// });

// stickyObserver.observe(section2);

//////////// Revealing element on scroll

const allSections = document.querySelectorAll('.section');

const revealSections = function (entries, observer) {
  const [entry] = entries;

  if (!entry.isIntersecting) return;
  entry.target.classList.remove('section--hidden');
  observer.unobserve(entry.target);
};

const sectionObserver = new IntersectionObserver(revealSections, {
  root: null,
  threshold: 0.15,
});

allSections.forEach(function (section) {
  sectionObserver.observe(section);

  section.classList.add('section--hidden');
});

//////////// Lazy loading image

const imgTargets = document.querySelectorAll('.lazy-img');

const loadImg = function (entries, observer) {
  const [entry] = entries;

  if (!entry.isIntersecting) return;

  entry.target.classList.remove('lazy-img');

  observer.unobserve(entry.target);
};

const imgObserver = new IntersectionObserver(loadImg, {
  root: null,
  threshold: 0,
});
imgTargets.forEach(img => imgObserver.observe(img));

/////////// Testimonial slider
const slider = function () {
  const slides = document.querySelectorAll('.slide');
  const btnLeft = document.querySelector('.slider__btn--left');
  const btnRight = document.querySelector('.slider__btn--right');
  const dotContainer = document.querySelector('.dots');

  const createDots = function () {
    slides.forEach(function (_, i) {
      dotContainer.insertAdjacentHTML(
        'beforeend',
        `<button class="dots__dot" data-slide="${i}"></button>`,
      );
    });
  };

  const activeDot = function (slide) {
    document
      .querySelectorAll('.dots__dot')
      .forEach(dot => dot.classList.remove('dots__dot--active'));

    document
      .querySelector(`.dots__dot[data-slide="${slide}"]`)
      .classList.add('dots__dot--active');
  };

  let curSlide = 0;
  const maxSlide = slides.length;

  const goToSlide = function (slide) {
    slides.forEach(
      (s, i) => (s.style.transform = `translateX(${100 * (i - slide)}%)`),
    );
  };

  // Next slide
  const nextSlide = function () {
    if (curSlide === maxSlide - 1) {
      curSlide = 0;
    } else {
      curSlide++;
    }

    goToSlide(curSlide);
    activeDot(curSlide);
  };

  // Previous slide
  const prevSlide = function () {
    if (curSlide === 0) {
      curSlide = maxSlide - 1;
    } else {
      curSlide--;
    }

    goToSlide(curSlide);
    activeDot(curSlide);
  };

  const init = function () {
    goToSlide(0);
    createDots();
    activeDot(0);
  };
  init();

  // Functions
  btnRight.addEventListener('click', nextSlide);
  btnLeft.addEventListener('click', prevSlide);

  document.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') nextSlide();
    e.key === 'ArrowLeft' && prevSlide();
  });

  dotContainer.addEventListener('click', function (e) {
    const { slide } = e.target.dataset;
    goToSlide(slide);
    activeDot(slide);
  });
};
slider();
