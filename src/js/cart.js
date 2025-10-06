import { renderCartItem } from "./render.js";


export function addTocart(product) {
    
    let cart = getCart()
    let isExist = cart.find(item => item.id === product.id)

        if(isExist) {
            isExist.quantity += 1
        } else {
            cart.push(product)
        }
        
        localStorage.setItem('cart', JSON.stringify(cart))
        updateCartCounter()
}

function getCart() {
    return JSON.parse(localStorage.getItem('cart')) || []
}


export function clearCart() {
    let container = document.querySelector('[data-js-cart-container]')
        container.innerHTML = ''
        localStorage.clear()
        container.innerHTML = `
        <p>Your cart is empty. Use the catalog to add new items.</p>
        <img src="./assets/icons/cart_page/empty-cart.png" alt="empty-cart-item">
        `
        calculateSum(getCart())
        updateCartCounter()
}

export function shoppingContinue() {
        let href = location.href
        let page = href.replace('cart', 'catalog')
        window.location.href = page
}

export function updateCountItem(id, action) {
    let cart = getCart()
    const item = cart.find(i => i.id === id)
    if (!item) return
        
        if (action === 'increase') {
            item.quantity++
        } else if (action === 'decrease' && item.quantity > 1) {
            item.quantity--
        }

        localStorage.setItem('cart', JSON.stringify(cart))
        updateCartCounter()
        renderCartItem()
}

export function deleteFromCart(id) {
    let cart = getCart()
    cart = cart.filter((item) => item.id !== id)
    localStorage.setItem('cart', JSON.stringify(cart))
    renderCartItem()
}

export function calculateSum(elements) {

    let subtotal = document.querySelector('[data-js-subtotal]')
    let total = document.querySelector('[data-js-total]')
    let shippingItem = document.querySelector('[data-js-shipping]')
    let shipping = 0
    if(elements.length > 0) {
        shipping = 30
    }
     
    let sum = elements.reduce((acc, cur) => acc + cur.price * cur.quantity, 0)
    subtotal.textContent = `$${sum}`
    shippingItem.textContent = `$${shipping}`
    total.textContent = `$${sum + shipping}`

}

export function updateCartCounter() {

    const counterField = document.querySelector('[data-js-cart-counter]')
    if (!counterField) return;
    let actualCart = getCart()
    let counter = actualCart.reduce((acc, cur) => acc + cur.quantity, 0) || 0
    
    if(counter === 0) {
        counterField.classList.remove('counter-number-visible')
    } else {
        counterField.textContent = counter
        counterField.classList.add('counter-number-visible')
    }

}



