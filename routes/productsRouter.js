const {Router} = require('express');
const {productController} = require('./../controllers');

const productsRouter = Router();

productsRouter.route('/')
.post(productController.createProduct)
.get(productController.getProducts);

productsRouter.route('/:id')
.get(productController.getProductById)
.patch(productController.updateProductById)
.delete(productController.deleteProductById);

productsRouter.route('/:productId/reviews')
.post(productController.createProductReview)
.get(productController.getProductReviews);


module.exports = productsRouter;