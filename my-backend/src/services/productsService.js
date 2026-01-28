import productsModel from '../models/productsModel.js';

export class ProductsService {
    
    async fetchAllProducts(){
        
        return await productsModel.allProducts()
    }

    async fetchProductsByCategory(categoryName){
        const products = await productsModel.productsByCategory(categoryName);
        return products;

    }
}

const productsService = new ProductsService();
export default productsService;