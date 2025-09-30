import { getData, renderCard, renderProductDetails } from "./loadingData.js";

export async function getPages() {

    let contentBlock = document.querySelector('#content-page');
    let header = document.querySelector('#header');
    let footer = document.querySelector('#footer');

    let params = new URLSearchParams(location.search)
    let page = params.get('page') || 'index'
    let id = params.get('id') || null

    let allProductsItems = await getData()

    function changeHistoryState(urlPath) {
    
        let path = `?page=${urlPath}`
        id ? path = `${path}` + `&id=${id}` : path
        history.pushState({page: urlPath}, '', path)
    }

    loadPage(page, contentBlock, id)

    window.addEventListener('popstate', (e) => {
        let page = e.state?.page || 'index'
        loadPage(page, contentBlock)
    })

    async function loadPage(pageName, container, id = null) {

        let url = pageName === 'index' ? `./${pageName}.html` : `./pages/${pageName}.html`

        await getContent(url, container, pageName)
    
        changeHistoryState(pageName)
    }

    async function loadComponent(componentName, container) {
        let url = `./components/${componentName}.html`
        await getContent(url, container)

        if(componentName === 'header') {
            let navLinks = [...document.querySelectorAll('a[data-navlink]')]
            
            navLinks.forEach(link => {
                link.addEventListener('click', (e) => {
                    e.preventDefault()
                    
                        let page = new URL(link.href).searchParams.get('page')
                        
                        navLinks.forEach(item => item.classList.remove("link-is-active"))
                        link.classList.add("link-is-active")
                        loadPage(page, contentBlock)
                    })
                })
            }
        }

    async function getContent(url, container, pageName = 'index') {
        try {
            let response = await fetch(url)
            if(!response.ok) {
                throw new Error(`HTTP error! Status: ${response.status}`)
            }

            let component = await response.text()
            container.innerHTML = component

            if(pageName === 'catalog') {
                let container = document.querySelector('.catalog_container')
                allProductsItems.map(productItem => renderCard(productItem, container))
            
                container.addEventListener('click', (e) => {
                
                let card = e.target.closest('.product_card-link')
                if(card) {
                    e.preventDefault()
                    let product = allProductsItems.find(item => item.id === card.id)
                    
                // async function costyl() {
                   loadPage('product-details-template', contentBlock, card.id)
                    renderProductDetails(product)
                // }   
                // costyl()
                }
            })
        }

        if(pageName === 'product-details-template') {
            let container = document.querySelector('[data-js-favorite]')
            
            let filtered = allProductsItems.filter(productItem => {
                return productItem.blocks.includes('You May Also Like')
            })

            filtered.map(item => renderCard(item, container))

            container.addEventListener('click', (e) => {
                
                let card = e.target.closest('.product_card-link')
                if(card) {
                    e.preventDefault()
    
                    let product = allProductsItems.find(item => item.id === card.id)
                    renderProductDetails(product)
                    changeHistoryState(pageName)
                }
            })
        }

    } catch(e) {
        container.innerHTML = 'Oooopss... Sorry, something went wrong'
        console.log(e);
        }
    }
    loadComponent('header', header)
    loadComponent('footer', footer)
}