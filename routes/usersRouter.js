const {Router} = require('express');
const {userController} = require('./../controllers');

const usersRouter = Router();

usersRouter.route('/')
.post(userController.createUser)
.get(userController.getUsers);

usersRouter.route('/:id')
.get(userController.getUserById)
.patch(userController.updateUserById)
.delete(userController.deleteUserById);

usersRouter.route('/:userId/orders')
.post(userController.createUserOrder)
.get(userController.getUserOrders);

module.exports = usersRouter;