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
            console.log(page);
            
            let navLinks = [...document.querySelectorAll('a[data-js-navlink]')]
            navLinks.forEach(item => item.classList.remove("link-is-active"))

            navLink.classList.add("link-is-active")
            
            loadPage(page, contentBlock)
        }
    })
}

export function changeActiveLinks() {
    let params = new URLSearchParams(location.search)
    let page = params.get('page')
    let str = `?page=${page}`
    console.log('change link started');
    
    let navLinks = [...document.querySelectorAll('a[data-js-navlink]')]
    navLinks.forEach(item => {
        item.classList.remove("link-is-active")
        
        if(item.href.includes(str)) {
            console.log(item);
            item.classList.add("link-is-active")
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

export function addToCartButton() {
    let buttons = document.querySelectorAll('[data-js-add-cart-button]')
    const counterField = document.querySelector('[data-js-cart-counter]')
    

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

export function transferToCatalog(pageName) {
    
    let allViewItemsButton = document.querySelectorAll('[data-js-view-all-items]') 

    allViewItemsButton.forEach(button => {

        button.addEventListener('click', () => {
            let href = location.href
            let page = href.replace(`?page=${pageName}`, '?page=catalog')
            
            window.location.href = page
        })
    })

}

export function changeQuantity() {

    const cartContainer = document.querySelector('[data-js-cart-container]');
    if(!cartContainer) return
    
    cartContainer.addEventListener('click', (e) => {
        const increaseBtn = e.target.closest('[data-action="increase"]')
        const decreaseBtn = e.target.closest('[data-action="decrease"]')
        const itemEl = e.target.closest('.cart_main-items')
        if (!itemEl) return


        const id = itemEl.firstElementChild.id
        
        if (increaseBtn) updateCountItem(id, 'increase')
        if (decreaseBtn) updateCountItem(id, 'decrease')
    });
    
}

