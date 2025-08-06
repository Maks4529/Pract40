const {Router} = require('express');

const reviewsRouter = Router();

reviewsRouter.route('/')
.post(() => {});

reviewsRouter.route('/:productId')
.get(() => {});

module.exports = reviewsRouter;