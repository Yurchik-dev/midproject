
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
        console.log(productItem.blocks);
              
        return productItem.blocks.includes(attribute)
    })
}

export let getProductItem = (id) => {
    return allProductsItems.find(item => item.id === id)
}

    




