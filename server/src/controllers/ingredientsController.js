const { Ingredients, Compound, Dishes } = require("../db");
const ApiError = require("../error/ApiError");
const { Op } = require("sequelize");

class IngredientsController {
    
    async get(req, res, next) {
        try {
            const { page = 1, limit = 50, search } = req.query;
            const offset = (page - 1) * limit;
            
            const whereCondition = {};
            if (search) {
                whereCondition.name = {
                    [Op.iLike]: `%${search}%`
                };
            }
            
            const ingredients = await Ingredients.findAll({
                where: whereCondition,
                limit: parseInt(limit),
                offset: offset,
                order: [['name', 'ASC']],
                include: [
                    {
                        model: Compound,
                        attributes: ['id_compound'],
                        include: [
                            {
                                model: Dishes,
                                attributes: ['id_dishes', 'name']
                            }
                        ]
                    }
                ]
            });
            
            return res.json({
                ingredients
            });
            
        } catch (error) {
            return next(ApiError.internal(error.message));
        }
    }

    async create(req, res, next) {
        try {
            const { name } = req.body;
            
            if (!name || name.trim().length === 0) {
                return next(ApiError.badRequest('Название ингредиента не может быть пустым'));
            }
            
            const trimmedName = name.trim();
            
            const existingIngredient = await Ingredients.findOne({
                where: { name: trimmedName }
            });
            
            if (existingIngredient) {
                return next(ApiError.conflict('Ингредиент с таким названием уже существует'));
            }
            
            const ingredient = await Ingredients.create({ name: trimmedName });
            
            return res.status(201).json({
                message: 'Ингредиент успешно создан',
                ingredient: {
                    id_ingredients: ingredient.id_ingredients,
                    name: ingredient.name
                }
            });
            
        } catch (error) {
            return next(ApiError.internal(error.message));
        }
    }

    async update(req, res, next) {
        try {
            const { id } = req.params;
            const { name } = req.body;
            
            if (!name || name.trim().length === 0) {
                return next(ApiError.badRequest('Название ингредиента не может быть пустым'));
            }
            
            const trimmedName = name.trim();
            
            const ingredient = await Ingredients.findByPk(id);
            if (!ingredient) {
                return next(ApiError.notFound('Ингредиент не найден'));
            }
            
            if (ingredient.name !== trimmedName) {
                const existingIngredient = await Ingredients.findOne({
                    where: { 
                        name: trimmedName,
                        id_ingredients: { [Op.ne]: id }
                    }
                });
                
                if (existingIngredient) {
                    return next(ApiError.conflict('Ингредиент с таким названием уже существует'));
                }
            }
            
            await Ingredients.update(
                { name: trimmedName },
                { where: { id_ingredients: id } }
            );
            
            const updatedIngredient = await Ingredients.findByPk(id);
            
            return res.json({
                message: 'Ингредиент успешно обновлен',
                ingredient: updatedIngredient
            });
            
        } catch (error) {
            return next(ApiError.internal(error.message));
        }
    }

    async delete(req, res, next) {
        try {
            const { id } = req.params;
            
            const ingredient = await Ingredients.findByPk(id, {
                include: [{
                    model: Compound,
                    attributes: ['id_compound']
                }]
            });
            
            if (!ingredient) {
                return next(ApiError.notFound('Ингредиент не найден'));
            }
            
            if (ingredient.Compounds && ingredient.Compounds.length > 0) {
                return next(ApiError.badRequest(
                    `Невозможно удалить ингредиент. Он используется в ${ingredient.Compounds.length} блюдах. Сначала удалите связи с блюдами.`
                ));
            }
            
            await Ingredients.destroy({ where: { id_ingredients: id } });
            
            return res.json({ 
                message: 'Ингредиент успешно удален',
                deletedIngredient: {
                    id_ingredients: ingredient.id_ingredients,
                    name: ingredient.name
                }
            });
            
        } catch (error) {
            return next(ApiError.internal(error.message));
        }
    }

}

module.exports = new IngredientsController();