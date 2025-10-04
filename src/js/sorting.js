
import { renderCatalog } from "./render.js";

export function sortingPrice(products) {
    let select = document.querySelector('[data-js-sorting-field]')

    select.addEventListener('change', () => {
        const value = select.value;
        
        let sorted = [...products];
        
        switch (value) {
            case 'lower-price':
            sorted.sort((a, b) => a.price - b.price);
            break;
            case 'higher-price':
            sorted.sort((a, b) => b.price - a.price);
            break;
            case 'popularity':
            sorted.sort((a, b) => b.popularity - a.popularity);
            break;
            case 'rate-range':
            sorted.sort((a, b) => b.rating - a.rating);
            break;
            case 'default':
            sorted;
            break;
        }

        renderCatalog(sorted)

    })

}