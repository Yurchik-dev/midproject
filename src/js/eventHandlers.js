import { loadPage } from "./navigation.js";
import { getProductItem } from "./loadingData.js";
import { addTocart, updateCountItem } from "./cart.js";

let contentBlock = document.querySelector('#content-page');


export function headerLinksNavigation() {

    let header = document.querySelector('#header');
    
    header.addEventListener('click', (e) => {
        let navLink = e.target.closest('a[data-js-navlink]')
        
        if(navLink) {
            e.preventDefault()
            let page = new URL(navLink.href).searchParams.get('page')
            changeActiveLinks(navLink)
            
            loadPage(page, contentBlock)
        }
    })
}

export function changeActiveLinks(link) {
        let navLinks = [...document.querySelectorAll('a[data-js-navlink]')]
        for(const item of navLinks) {
            item.classList.remove("link-is-active")
        }
        link.classList.add("link-is-active")
}

export function clickOnProductCard() {
    let productCards = [...document.querySelectorAll('.product-card-link')]
    let page = 'product-details-template'

    for(const productCard of productCards) {
        productCard.addEventListener('click', (e) => {
            e.preventDefault()
            let id = productCard.id
            loadPage(page, contentBlock, id)
        })
    }
}

export function addToCartButton() {
    let buttons = document.querySelectorAll('[data-js-add-cart-button]')
    
    for(const button of buttons) {
        button.addEventListener('click', (e) => {
            let link = e.target.closest('.product-card-describe').previousElementSibling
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
    }
}

export function transferToCatalog(pageName) {
    
    let allViewItemsButton = document.querySelectorAll('[data-js-view-all-items]') 

    for(const button of allViewItemsButton) {
        button.addEventListener('click', () => {
            let href = location.href
            let page = href.replace(`?page=${pageName}`, '?page=catalog')
            globalThis.location.href = page
        })
    }
}

export function changeQuantity() {

    const cartContainer = document.querySelector('[data-js-cart-container]');
    if(!cartContainer) return
    
    cartContainer.addEventListener('click', (e) => {
        const increaseBtn = e.target.closest('[data-action="increase"]')
        const decreaseBtn = e.target.closest('[data-action="decrease"]')
        const itemEl = e.target.closest('.cart-main-items')
        if (!itemEl) return


        const id = itemEl.firstElementChild.id
        
        if (increaseBtn) updateCountItem(id, 'increase')
        if (decreaseBtn) updateCountItem(id, 'decrease')
    });
    
}

