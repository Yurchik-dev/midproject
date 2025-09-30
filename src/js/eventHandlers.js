import { loadPage } from "./navigation.js"

let contentBlock = document.querySelector('#content-page');

export function headerLinksNavigation() {
    let header = document.querySelector('#header');
    
    header.addEventListener('click', (e) => {
        let navLink = e.target.closest('a[data-js-navlink]')
        
        if(navLink) {
            e.preventDefault()

            let page = new URL(navLink.href).searchParams.get('page')

            let navLinks = [...document.querySelectorAll('a[data-js-navlink]')]
            navLinks.forEach(item => item.classList.remove("link-is-active"))
            navLink.classList.add("link-is-active")

            loadPage(page, contentBlock)
        }
    })
}


export function clickOnProductCard() {
    let productCards = [...document.querySelectorAll('.product_card-link')]
    let page = 'product-details-template'
    productCards.forEach(productCard => {
        productCard.addEventListener('click', (e) => {
            e.preventDefault()
            let id = productCard.id
            loadPage(page, contentBlock, id)
        })
    })
}
