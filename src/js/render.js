import { pagination } from "./pagination.js"
   
export function renderCatalog(products) {
    let container = document.querySelector('.catalog_container')
    pagination(products, container)
    // products.map(productItem => renderCard(productItem, container))
}

export function renderCard(element, container) {

    let card = document.createElement('div')
    card.id = element.id
    card.classList.add('product_card')
    card.innerHTML =  `
        <a id="${element.id}" href="id=${element.id}" class="product_card-link">
        ${element.salesStatus ? '<span class="product_card-sale">SALE</span>' : ''}
            <img 
                class="product_card-image"
                src="./assets/images/${element.imageUrl}" 
                alt="product-card-1"
                width="296"
                height="400"
                >
        </a>
        <div class="product_card-describe">
            <p class="product_card-name">${element.name}</p>
            <p class="product_card-price">$${element.price}</p>
            <button class="button button-cart">Add To Cart</button>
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

// export function renderProductDetails() {
//     let productName = document.querySelector('[data-js-product-name]')
//     let productPrice = document.querySelector('[data-js-product-price]')
//     let productImage = document.querySelector('[data-js-product-image]')

//     console.log(productImage, productName, productPrice);
    
// }



