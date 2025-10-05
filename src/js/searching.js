
import { allProductsItems } from "./loadingData.js"
import { loadPage } from "./navigation.js"

export function searchingProduct() {
    
    const searchInput = document.querySelector('[data-js-search-input]')
    const searchBtn = document.querySelector('[data-js-search-button]')
    const popup = document.querySelector('[data-js-search-popup]')
    let products = [...allProductsItems]

    searchBtn.addEventListener('click', handleSearch)
    searchInput.addEventListener('keypress', e => {
    if (e.key === 'Enter') handleSearch()
    })

    function handleSearch() {
    const query = searchInput.value.trim().toLowerCase()
    console.log(query);
    
    if (!query) return

    const found = products.find(p => 
        p.name.toLowerCase().includes(query) ||
        p.id.toLowerCase() === query
    )

    if (found) {
        openProductDetails(found.id)
    } else {
        showPopup('Product not found')
    }
    }

    function openProductDetails(productId) {
        let page = 'product-details-template'
        let contentBlock = document.querySelector('#content-page');
        loadPage(page, contentBlock, productId)
    }
    
    function showPopup(message) {
    popup.textContent = message
    popup.classList.add('popup-is-active')

    setTimeout(() => {
        popup.classList.remove('popup-is-active')
    }, 2000)
    }
}