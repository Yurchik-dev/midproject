import { allProductsItems, filteredData, filterBlocksAttribute, getProductItem } from "./loadingData.js";
import { renderCard, renderCatalog, renderProductDetails, renderSelected } from "./render.js";
import { headerLinksNavigation, clickOnProductCard } from "./eventHandlers.js";
import { openModalWindow } from "./modalWindow.js";

export async function getPages() {
    
    let contentBlock = document.querySelector('#content-page');
    let header = document.querySelector('#header');
    let footer = document.querySelector('#footer');
    let {page, id} = getParamsFromUrl()

    loadPage(page, contentBlock, id)

    window.addEventListener('popstate', (e) => {
        let page = e.state?.page || 'index'
        
        
        loadPage(page, contentBlock)
    })
    loadComponent('header', header)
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
        openModalWindow()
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
            }

            if(pageName === 'index') {
                let selectContainer = document.querySelector('[data-js-selected]')
                let newProductsContainer = document.querySelector('[data-js-new-arrivals]')
                renderSelected(filteredData(filterBlocksAttribute.selectCategory), selectContainer)
                renderSelected(filteredData(filterBlocksAttribute.similarModels), newProductsContainer)
            }

            if(pageName === 'product-details-template') {
                renderProductDetails(getProductItem(id))
                let likelyProductsContainer = document.querySelector('[data-js-favorite]')
                renderSelected(filteredData(filterBlocksAttribute.selectCategory), likelyProductsContainer)
            }

            } catch(e) {
                container.innerHTML = 'Oooopss... Sorry, something went wrong'
                console.log(e);
            }
    }




