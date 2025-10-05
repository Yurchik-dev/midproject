
// Цей код взятий з чатику, я б до такого на данному етапі не додумався)))
// але я програвся з цим слайдером і він в мене не хотів працювати через 4 картки, 
// лишались пробіли короче фігня була, витратилось багато часу і в підсумку за мене слайдер зробив чат)) 

export function carousel() {
  const sliderContainer = document.querySelector('[data-js-slider-container]');
  const prevBtn = document.querySelector('[data-js-slider-prev]');
  const nextBtn = document.querySelector('[data-js-slider-next]');
  if (!sliderContainer) return;

  const wrapper = sliderContainer.closest('.slider_wrapper') || sliderContainer.parentElement;
  let originalSlides = Array.from(sliderContainer.querySelectorAll('[data-js-slider-item]'));
  const N = originalSlides.length;

  const cs = getComputedStyle(sliderContainer);
  const gap = parseFloat(cs.gap) || 0;
  const cardWidth = originalSlides[0].offsetWidth;
  const slideStep = cardWidth + gap;

  let slidesToShow = Math.max(1, Math.round((wrapper.clientWidth) / slideStep));

  slidesToShow = Math.min(slidesToShow, N);


  for (let i = N - slidesToShow; i < N; i++) {
    const clone = originalSlides[i].cloneNode(true);
    clone.classList.add('clone');
    sliderContainer.insertBefore(clone, sliderContainer.firstChild);
  }
  for (let i = 0; i < slidesToShow; i++) {
    const clone = originalSlides[i].cloneNode(true);
    clone.classList.add('clone');
    sliderContainer.appendChild(clone);
  }


  const allSlides = Array.from(sliderContainer.querySelectorAll('[data-js-slider-item]'));
  let currentIndex = slidesToShow;
  let isMoving = false;

  sliderContainer.style.transform = `translateX(${-slideStep * currentIndex}px)`;
  sliderContainer.style.transition = 'transform 0.35s ease';

  function moveTo(index) {
    if (isMoving) return;
    isMoving = true;
    sliderContainer.style.transition = 'transform 0.35s ease';
    sliderContainer.style.transform = `translateX(${-slideStep * index}px)`;
  }

  nextBtn.addEventListener('click', () => {
    if (isMoving) return;
    currentIndex++;
    moveTo(currentIndex);
  });

  prevBtn.addEventListener('click', () => {
    if (isMoving) return;
    currentIndex--;
    moveTo(currentIndex);
  });

  sliderContainer.addEventListener('transitionend', () => {
    isMoving = false;

    if (currentIndex >= N + slidesToShow) {
      sliderContainer.style.transition = 'none';
      currentIndex = slidesToShow;
      sliderContainer.style.transform = `translateX(${-slideStep * currentIndex}px)`;

      sliderContainer.getBoundingClientRect();
      sliderContainer.style.transition = 'transform 0.35s ease';
    }

    if (currentIndex < slidesToShow) {
      sliderContainer.style.transition = 'none';
      currentIndex = N + slidesToShow - 1;
      sliderContainer.style.transform = `translateX(${-slideStep * currentIndex}px)`;
      sliderContainer.getBoundingClientRect();
      sliderContainer.style.transition = 'transform 0.35s ease';
    }
  });
}

carousel()

// export function carousel() {
//     let sliderContainer = document.querySelector('[data-js-slider-container]')
//     let prev = document.querySelector('[data-js-slider-prev]')
//     let next = document.querySelector('[data-js-slider-next]')
//     let sliderItems = document.querySelectorAll('[data-js-slider-item]')

//     let slides = [
//         'https://placehold.co/800x400?text=Hello+World1',
//         'https://placehold.co/800x400?text=Hello+World2',
//         'https://placehold.co/800x400?text=Hello+World3',
//         'https://placehold.co/800x400?text=Hello+World4',
//         'https://placehold.co/800x400?text=Hello+World5'
//     ]

//     let currentIndex = 0

//     const setupSlides = () => {
//         slides.forEach((slide, index) => {
//             const img = document.createElement('img')
//             img.src = slide
//             img.dataset.index = index
//             img.alt = `slide ${index + 1}`

//             sliderContainer.appendChild(img)
//         }) 

//         let firstClone = sliderContainer.firstElementChild.cloneNode(true)
//         let lastClone = sliderContainer.lastElementChild.cloneNode(true)

//         sliderContainer.appendChild(firstClone)
//         sliderContainer.insertBefore(lastClone, sliderContainer.firstChild)
//     }

//     setupSlides()

//     // let style = getComputedStyle(sliderContainer)

//     // let gap = parseInt(style.gap) || 0
//     // let cardWidth = sliderItems[0].offsetWidth
//     // let firstClone = sliderContainer.firstElementChild.cloneNode(true)
//     // let lastClone = sliderContainer.lastElementChild.cloneNode(true)
//     const initSlider = () => {
//         const slideWidth = sliderContainer.firstElementChild.offsetWidth
//         console.log(slideWidth);
//         // sliderContainer.translate = `-${slideWidth * (currentIndex + 1)}px`
//         sliderContainer.style.transform = `translateX(${-slideWidth * (currentIndex + 1)}px)`
//     }

//     initSlider()

//     prev.addEventListener('click', () => {

//     })

//     next.addEventListener('click', () => {
//         let slideWidth = sliderContainer.firstElementChild.offsetWidth
//         console.log(slideWidth);
        
//         currentIndex++
//         sliderContainer.style.transform = `translateX(${-slideWidth * (currentIndex + 1)}px)`

//         // sliderContainer.addEventListener(
//         //     'transitionend',
//         //     () => {
//         //         if(currentIndex >= sliderItems.length) {
//         //             currentIndex = 0;
//         //             sliderContainer.style.transition = 'none'
//         //             sliderContainer.style.translate = `-${slideWidth * (currentIndex + 1)}px`
//         //         }
//         //     },
//         //     {once: true}
//         // )
//     })
// }