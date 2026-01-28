import productsService from '../services/productsService.js';

export class ProductsController {

    async getAllProducts(req, res) {
        try {
            const products = await productsService.fetchAllProducts();

            res.status(200).json({
                success: true,
                data: products
            });

        } catch (err) {

            res.status(err.statusCode || 500).json({
                success: false,
                message: err.message
            });
        }
    }

    async getProductsByCategory(req, res) {

        const { categoryName } = req.params;
        try {
            const products = await productsService.fetchProductsByCategory(categoryName);
            res.status(200).json({
                success: true,
                data: products
            });

        } catch (err) {

            res.status(err.statusCode || 500).json({
                success: false,
                message: err.message
            });
        }
    }
}

const productsController = new ProductsController();
export default productsController;