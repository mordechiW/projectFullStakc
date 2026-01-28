import db from "../config/db.js";

export class ProductsModel {

    async allProducts() {
        const result =  await db.query('SELECT * FROM products');
        return result.rows;
    }

    async productsByCategory(categoryName) {
        const query = `SELECT p.*, c.name as category_name, c.title as category_title FROM products p 
                       JOIN categories c ON p.category_id = c.id 
                       WHERE c.name = $1`;

        const result = await db.query(query, [categoryName]);
        return result.rows;
    }
}

const productsModel = new ProductsModel();
export default productsModel;