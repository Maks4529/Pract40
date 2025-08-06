const {Router} = require('express');
const usersRouter = require('./usersRouter');
const productsRouter = require('./productsRouter');
const ordersRouter = require('./ordersRouter');
const reviewsRouter = require('./reviewsRouter');

const router = Router();

router.use('/users', usersRouter);
router.use('/products', productsRouter);
router.use('/orders', ordersRouter);
router.use('/reviews', reviewsRouter);

module.exports = router;