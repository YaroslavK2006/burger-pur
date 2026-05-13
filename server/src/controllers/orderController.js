const { Orders, OrderCustomer, User, Status } = require('../db/index');
const ApiError = require('../error/ApiError');
const jwt = require('jsonwebtoken');

class OrderController {
    async createOrder(req, res, next) {
        try {
            const { orders, comment, id_user, id_customer, customer_data } = req.body;
            
            let finalCustomerId = id_customer;

            if (!id_user) {
                if (!customer_data) {
                    return next(ApiError.badRequest('Данные клиента (customer_data) обязательны для гостевого заказа'));
                }

                const newCustomer = await OrderCustomer.create({
                    name: customer_data.name,
                    phone: customer_data.phone,
                    email: customer_data.email,
                    address: customer_data.address
                });

                finalCustomerId = newCustomer.id_customer;
            }

            const order = await Orders.create({
                orders,
                comment,
                id_user: id_user || null, 
                id_customer: finalCustomerId,
                id_status: 1
            });

            return res.json(order);

        } catch (error) {
            console.error("Ошибка при создании заказа:", error);
            next(ApiError.internal(error.message));
        }
    }

    async getAll(req, res, next) {
    try {
        const orders = await Orders.findAll({
            order: [['createdAt', 'DESC']],
            include: [
                {
                    model: User,
                    attributes: ['id_user', 'name', 'phone', 'email', 'city', 'img']
                },
                {
                    model: OrderCustomer,
                    attributes: ['id_customer', 'name', 'phone', 'email', 'address']
                },
                {
                    model: Status,
                    attributes: ['id_status', 'name']
                }
            ]
        });

        res.json(orders);
    } catch (error) {
        next(ApiError.internal(error.message));
    }
}


    async get(req, res, next) {
        try {
            const orders = await Orders.findAll({
                where: { id_user: req.user.id_user },
                include: [{ model: Status }]
            });
            res.json(orders);
        } catch (error) {
            next(ApiError.internal(error.message));
        }
    }

    async update(req, res, next) {
        try {
            const { id } = req.params;
            const { id_status } = req.body;

            const order = await Orders.findByPk(id);
            if (!order) {
                return next(ApiError.notFound('Заказ не найден'));
            }

            await order.update({ id_status });
            res.json(order);
        } catch (error) {
            next(ApiError.internal(error.message));
        }
    }
}

module.exports = new OrderController();