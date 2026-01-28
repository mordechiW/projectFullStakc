import { Router } from 'express';
import productsController from '../controllers/productsController.js';

const productsRouter = Router();

productsRouter.get('/products', (req, res) => productsController.getAllProducts(req, res));

productsRouter.get('/products/:categoryName', (req, res) => productsController.getProductsByCategory(req, res));

export default productsRouter;