import { pagination } from "./pagination.js";
import { calculateSum, clearCart, shoppingContinue, deleteFromCart, updateCartCounter } from "./cart.js";
import { toastMessage } from "./toast.js";
   
export function renderCatalog(products) {
    let container = document.querySelector('.catalog-container')
    pagination(products, container)
    
}

export function renderCard(element, container) {

    let card = document.createElement('div')
    card.id = element.id
    card.classList.add('product-card')
    card.innerHTML =  `
        <a id="${element.id}" href="id=${element.id}" class="product-card-link">
        ${element.salesStatus ? '<span class="product-card-sale">SALE</span>' : ''}
            <img 
                class="product-card-image"
                src="./assets/images/${element.imageUrl}" 
                alt="product-card-1"
                width="296"
                height="400"
                >
        </a>
        <div class="product-card-describe">
            <p class="product-card-name">${element.name}</p>
            <p class="product-card-price">$${element.price}</p>
            <button class="button button-cart" data-js-add-cart-button>Add To Cart</button>
        </div>`

    container.appendChild(card)
}

export function renderProductDetails(element) {
    let productName = document.querySelector('[data-js-product-name]')
    let productPrice = document.querySelector('[data-js-product-price]')
    let productImage = document.querySelector('[data-js-product-image]')

    productName.textContent = `${element.name}`
    productPrice.textContent = `$${element.price}`
    productImage.src = `./assets/images/${element.imageUrl}`
}

export function renderSelected(products, container) {
    if (container) products.map(productItem => renderCard(productItem, container))
}

export function renderCartItem() {
    const container = document.querySelector('[data-js-cart-container]')
    const clearButton = document.querySelector('[data-js-clear-cart-button]')
    const continueButton = document.querySelector('[data-js-shopping-button]')
    const checkoutButton = document.querySelector('[data-js-checkout]')

    let elements = JSON.parse(localStorage.getItem('cart')) || []
    updateCartCounter()

    if(elements.length <= 0) {
        container.innerHTML = `
        <p>Your cart is empty. Use the catalog to add new items.</p>
        <img src="./assets/icons/cart_page/empty-cart.png" alt="empty-cart-item">
        `
    } else {
        container.innerHTML = ''
            for(const element of elements) {
                let cartItem = document.createElement('div')
                    cartItem.classList.add('cart-main-items')

                    let total = element.price * element.quantity
                    cartItem.innerHTML = `
                        <a id="${element.id}" href="id=${element.id}" class="cart-main-image product-card-link">
                            <img src="./assets/images/${element.image}" alt="product_item-${element.id}">
                        </a>
                        <div class="cart-main-name">
                            ${element.name}
                        </div>
                        <div class="cart-main-price">
                            $${element.price}
                        </div>
                        <div class="cart-main-quantity">
                            <button class="cart-decrease" data-action="decrease"> - </button>
                            <output class="cart-value">${element.quantity}</output>
                            <button class="cart-increase" data-action="increase"> + </button>
                        </div>
                        <div class="cart-main-total">
                            $${total}
                        </div>
                        <button class="cart-main-removeItem" data-js-remove-cart-item>
                            <img src="./assets/icons/cart_page/icon_delete_product-item.png" alt="delete_icon">
                        </button>
                        `
                            container.appendChild(cartItem)

                        cartItem.addEventListener('click', (e) => {
                        let target = e.target.closest('.cart-main-removeItem')
                            if(target) {
                                let parent = target.parentElement
                                let id = parent.firstElementChild.id
                                deleteFromCart(id)
                        }
                    })
            }
    }

    clearButton.addEventListener('click', clearCart)
    continueButton.addEventListener('click', shoppingContinue)
    calculateSum(elements)
    checkoutButton.addEventListener('click', () => toastMessage('Thank you for your purchase.'))

}





