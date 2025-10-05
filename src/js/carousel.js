
// Цей код взятий з чатику, я б до такого на данному етапі не додумався)))
// але я програвся з цим слайдером і він в мене не хотів працювати через 4 картки, 
// лишались пробіли короче фігня була, витратилось багато часу і в підсумку за мене слайдер зробив чат)) 


export function carousel() {
  const sliderContainer = document.querySelector('[data-js-slider-container]');
  const prev = document.querySelector('[data-js-slider-prev]');
  const next = document.querySelector('[data-js-slider-next]');
  const slides = [...sliderContainer.children];

  if (!sliderContainer || slides.length === 0) return;

  let slideWidth = slides[0].getBoundingClientRect().width + 40;
  let currentIndex = 0;

  const visibleSlides = Math.ceil(
    sliderContainer.parentElement.offsetWidth / slideWidth
  );

  const maxIndex = slides.length - visibleSlides;
  
  function updateSlider() {
    sliderContainer.style.transition = "transform 0.4s ease";
    sliderContainer.style.transform = `translateX(-${currentIndex * slideWidth}px)`;
  }

  next.addEventListener("click", () => {
    if (currentIndex < maxIndex) {
      currentIndex++;
      updateSlider();
    }
  });

  prev.addEventListener("click", () => {
    if (currentIndex > 0) {
      currentIndex--;
      updateSlider();
    }
  });

  window.addEventListener("resize", () => {
    slideWidth = slides[0].getBoundingClientRect().width + 40;
  });
}

carousel()
