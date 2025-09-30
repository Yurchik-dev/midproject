
export let getData = async () => {
        try {
            let response = await fetch('./assets/data.json');
            let json = await response.json()
            return json.data

        } catch (error) {
           console.log(error.message);
        }
    }

export const allProductsItems = await getData()

export let filterBlocksAttribute = {
    selectCategory: 'Selected Products',
    newProductsArrival: 'New Products Arrival',
    similarModels: 'You May Also Like'
}

export let filteredData = (attribute) => {
    return allProductsItems.filter(productItem => {        
        return productItem.blocks.includes(attribute)
    })
}

export let getProductItem = (id) => {
    console.log(allProductsItems.find(item => item.id === id));
    
    return allProductsItems.find(item => item.id === id)
}

    




