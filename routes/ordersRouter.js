const {Router} = require('express');

const ordersRouter = Router();

ordersRouter.route('/')
.post(() => {})
.get(() => {});

module.exports = ordersRouter;