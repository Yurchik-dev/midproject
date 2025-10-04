import { allProductsItems } from "./loadingData.js";
import { renderCatalog } from "./render.js";
import { sortingPrice } from "./sorting.js";


export function filterProducts() {
    const products = [...allProductsItems]
    const filterButton = document.querySelector('[data-js-filter-button]')
    const filterField = document.querySelector('[data-js-filterItems]')

    const filters = {
        color: null,
        category: null,
        size: null,
        salesStatus: null
    }

    sortingPrice(products)

    filterButton.addEventListener('mouseover', (e) => {
        filterField.classList.add('catalog_main-filter-visible')
        filterButton.classList.add('button-filters-active')
    })

    filterField.addEventListener('mouseleave', (e) => {
        filterField.classList.remove('catalog_main-filter-visible')
        filterButton.classList.remove('button-filters-active')
    })

    filterField.addEventListener('click', (e) => {
        const li = e.target.closest('li')
        const dropdown = e.target.closest('div')
        const applyBtn = e.target.closest('[data-js-filter-apply]')
        const clearBtn = e.target.closest('[data-js-filter-clear]')

            if(li) {
                const value = li.dataset.value
                const key = dropdown.dataset.filter
                
                filters[key] = filters[key] === null ? value : null
                li.classList.toggle('active-filter-li')
            }
            if(applyBtn) {
                applyFilter()
            }
            if(clearBtn) {
                filterField.classList.remove('catalog_main-filter-visible')
                filterField.querySelectorAll('li').forEach(item => item.classList.remove('active-filter-li'))
                renderCatalog(products)
            }
    })

    function applyFilter() {

        let filtered = products.filter(product => {
            return Object.entries(filters).every(([key, value]) => {
                if (value === null) return true;
                if (key === "salesStatus") return product[key] === (value === "true");
                return product[key] === value;
            })
        })
        
        renderCatalog(filtered)
        sortingPrice(filtered)
    }

}