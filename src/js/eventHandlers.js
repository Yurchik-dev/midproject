import { loadPage } from "./navigation.js";
import { getProductItem } from "./loadingData.js";
import { addTocart } from "./cart.js";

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
    //     document.addEventListener('click', (e) => {
    //     let productCard = e.target.closest('.product_card-link')
    //     if (!productCard) return // кликнули не по карточке

    //     e.preventDefault()
    //     let id = productCard.id
    //     let page = 'product-details-template'
    //     loadPage(page, contentBlock, id)
    // })
    productCards.forEach(productCard => {
        productCard.addEventListener('click', (e) => {
            e.preventDefault()
            let id = productCard.id
            loadPage(page, contentBlock, id)
        })
    })
}

export function addToCartButton() {
    let buttons = document.querySelectorAll('[data-js-add-cart-button]')

    buttons.forEach(button => {
        button.addEventListener('click', (e) => {
            let link = e.target.closest('.product_card-describe').previousElementSibling
            let item = getProductItem(link.id)
            
            let product = {
                id: item.id,
                name: item.name,
                price: item.price,
                image: item.imageUrl,
                sale: item.salesStatus,
                quantity: 1
            }
            addTocart(product)
        })
    })
}

