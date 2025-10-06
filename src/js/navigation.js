import { allProductsItems, filteredData, filterBlocksAttribute, getProductItem} from "./loadingData.js";
import { renderCatalog, renderProductDetails, renderSelected, renderCartItem } from "./render.js";
import { headerLinksNavigation, clickOnProductCard, addToCartButton, transferToCatalog, changeQuantity, changeActiveLinks } from "./eventHandlers.js";
import { modalWindow } from "./modalWindow.js";
import { tabFunction } from "./tabs.js";
import { carousel } from "./carousel.js";
import { filterProducts } from "./filtering.js";
import { updateCartCounter } from "./cart.js"; 
import { searchingProduct } from "./searching.js";

export async function getPages() {
    
    let contentBlock = document.querySelector('#content-page')
    let header = document.querySelector('#header')
    let footer = document.querySelector('#footer')
    let {page, id} = getParamsFromUrl()

    // завантаження сторінки при релоаді
    await loadPage(page, contentBlock, id) 

    // contentBlock.classList.add('is-loaded')
    // зміна сторінок при навігації назад/вперед
    window.addEventListener('popstate', (e) => {
        console.log(e.state.page);
        console.log(e.state);
        
        let page = e.state?.page || 'index'
        loadPage(page, contentBlock)
    })
    // завантаження компонентів
    await loadComponent('header', header)
    
    let params = getParamsFromUrl()
    let activeLink = document.querySelector(`#${params.page}`)
    changeActiveLinks(activeLink)
    updateCartCounter()
    modalWindow()
    loadComponent('footer', footer)
}

    function getParamsFromUrl() {
        let params = new URLSearchParams(location.search)
        return {
            page: params.get('page') || 'index',
            id: params.get('id') || null
        }
    }

export async function loadPage(pageName, container, id = null) {
        
        let url = pageName === 'index' ? `./${pageName}.html` : `./pages/${pageName}.html`
        
        await getContent(url, container, pageName, id)
        
        changeHistoryState(pageName, id)
        clickOnProductCard()
        addToCartButton()
        
    }

    function changeHistoryState(urlPath, id = null) {
        let path = `?page=${urlPath}`
        id ? path = `${path}` + `&id=${id}` : path
        history.pushState({page: urlPath}, '', path)
    }

export async function loadComponent(componentName, container) {
        let url = `./components/${componentName}.html`
        await getContent(url, container)
        headerLinksNavigation()
    }

export async function getContent(url, container, pageName, id = null) {
        try {
            let response = await fetch(url)
            if(!response.ok) {
                throw new Error(`HTTP error! Status: ${response.status}`)
            }

            let component = await response.text()
            container.innerHTML = component

            if(pageName === 'catalog') {
                renderCatalog(allProductsItems)
                filterProducts()
                searchingProduct()
            }

            if(pageName === 'about') {
                transferToCatalog(pageName)
            }

            if(pageName === 'index') {
                carousel()
                transferToCatalog(pageName)
                let selectContainer = document.querySelector('[data-js-selected]')
                let newProductsContainer = document.querySelector('[data-js-new-arrivals]')
                renderSelected(filteredData(filterBlocksAttribute.selectCategory), selectContainer)
                renderSelected(filteredData(filterBlocksAttribute.similarModels), newProductsContainer)
            }

            if(pageName === 'product-details-template') {
                renderProductDetails(getProductItem(id))
                tabFunction()
                let likelyProductsContainer = document.querySelector('[data-js-favorite]')
                renderSelected(filteredData(filterBlocksAttribute.selectCategory), likelyProductsContainer)
            }
            if(pageName === 'cart') {
                renderCartItem()
                changeQuantity()
            }

            } catch(e) {
                container.innerHTML = `
                <h2>Oooopss... Sorry, something went wrong</h2>
                `
                console.log(e);
            }
    }





            // switch (pageName) {
            //     case 'index':
            //         carousel()
            //         let selectContainer = document.querySelector('[data-js-selected]')
            //         let newProductsContainer = document.querySelector('[data-js-new-arrivals]')
            //         renderSelected(filteredData(filterBlocksAttribute.selectCategory), selectContainer)
            //         renderSelected(filteredData(filterBlocksAttribute.similarModels), newProductsContainer)
            //         break;
            //     case 'catalog':
            //         renderCatalog(allProductsItems)
            //         break;
            //     case 'product-details-template':
            //         renderProductDetails(getProductItem(id))
            //         tabFunction()
            //         let likelyProductsContainer = document.querySelector('[data-js-favorite]')
            //         renderSelected(filteredData(filterBlocksAttribute.selectCategory), likelyProductsContainer)
            //     case 'cart':
            //         console.log('this is cart')
            //         cart(5)
            //     default:
            //         break;
            // }