
export const getData = async () => {
        try {
            const response = await fetch('./assets/data.json');
            const json = await response.json()
            return json.data

        } catch (error) {
           return error.message;
        }
    }

export const allProductsItems = await getData()


export const filterBlocksAttribute = {
    selectCategory: 'Selected Products',
    newProductsArrival: 'New Products Arrival',
    similarModels: 'You May Also Like'
}

export const filteredData = (attribute) => {
    return allProductsItems.filter(productItem => { 
        return productItem.blocks.includes(attribute)
    })
}

export const getProductItem = (id) => {
    return allProductsItems.find(item => item.id === id)
}

    




