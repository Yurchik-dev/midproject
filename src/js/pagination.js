import { renderCard } from "./render.js";
import { clickOnProductCard } from "./eventHandlers.js";
import { filterProducts } from "./filtering.js";
import { searchingProduct } from "./searching.js";


export function pagination(arrayOfProducts, renderContainer) {

                 filterProducts()
                searchingProduct()

    let countValueStart = document.querySelector('[data-pagination-start]')
    let countValueEnd = document.querySelector('[data-pagination-end]')
    let countValueTotal = document.querySelector('[data-pagination-total]')

    let currentPage = 1
    let itemPerPage = 12
    let products = [...arrayOfProducts]
    let total = products.length
    let numberOfBtns = Math.ceil(total / itemPerPage)

    displayProductPage(currentPage)
    operatingNavigationButtons(numberOfBtns)

    function displayProductPage(page) {
    
        let start = (page - 1) * itemPerPage
        let end = start + itemPerPage
        let sliceItems = products.slice(start, end)
        
        renderContainer.innerHTML = ''

        if(sliceItems.length <= 0) {
            renderContainer.innerHTML = `
            <p>Sorry, not found available goods. Our sales managers already are finding this position..</p>
            `
        }

        sliceItems.forEach(item => renderCard(item, renderContainer))
        // clickOnProductCard()
        // addToCardButton()

        renderButtons(numberOfBtns, page)
        renderCountValue(start, end, total)
    }

    function renderButtons(buttonsCount, currentPageValue) {
        let btnContainer = document.querySelector('.catalog_pagination-buttons')
        btnContainer.innerHTML = ''

        for (let i = 1; i <= buttonsCount; i++) {
            let button = document.createElement('button')
            button.classList.add('pagination_button')
            button.dataset.current = i
            button.textContent = i

            if (i === currentPageValue) button.classList.add('button-is-active')

            button.addEventListener('click', (e) => {
                let currentValue = Number(e.target.dataset.current)
                currentPage = currentValue
                displayProductPage(currentPage)
            })

            btnContainer.appendChild(button)
        }
    }

    function renderCountValue(start, end, total) {
        countValueStart.textContent = start + 1
        countValueTotal.textContent = total
        countValueEnd.textContent = (end > total) ? total : end
    }

    function operatingNavigationButtons(maxLength) {

    let prevButton = document.querySelector('[data-js-navigation-prev]')
    let nextButton = document.querySelector('[data-js-navigation-next]')

        prevButton.addEventListener('click', () => {
            if(currentPage > 1) {
                currentPage--
                displayProductPage(currentPage)
            }
        })

        nextButton.addEventListener('click', () => {
            console.log(maxLength, currentPage);
            
            if(currentPage < maxLength) {
                currentPage++
                displayProductPage(currentPage)
            } else return
        })

    }
    
}



