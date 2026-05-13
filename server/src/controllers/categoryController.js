const { Category, Dishes } = require("../db");
const ApiError = require("../error/ApiError");
const { Op } = require("sequelize");

class CategoryController {
    
    async get(req, res, next) {
        try {
            const categories = await Category.findAll({});
            return res.json({categories});
        } catch (error) {
            return next(ApiError.internal(error.message));
        }
    }

    async create(req, res, next) {
        try {
            const { name, percent } = req.body;
            
            if (!name || name.trim().length === 0) {
                return next(ApiError.badRequest('Название категории не может быть пустым'));
            }
            const trimmedName = name.trim();
            
            if (percent && (percent < 0 || percent > 100)) {
                return next(ApiError.badRequest('Процент должен быть в диапазоне от 0 до 100'));
            }
            
            const existingCategory = await Category.findOne({
                where: { name: trimmedName }
            });
            
            if (existingCategory) {
                return next(ApiError.conflict('Категория с таким названием уже существует'));
            }
            
            const category = await Category.create({ 
                name: trimmedName,
                percent: percent || 0
            });
            
            return res.status(201).json({
                message: 'Категория успешно создана',
                category: {
                    id_category: category.id_category,
                    name: category.name,
                    percent: category.percent
                }
            });
            
        } catch (error) {
            return next(ApiError.internal(error.message));
        }
    }

    async update(req, res, next) {
        try {
            const { id } = req.params;
            const { name, percent } = req.body;
            
            const category = await Category.findByPk(id);
            if (!category) {
                return next(ApiError.notFound('Категория не найдена'));
            }
            
            const updateData = {};

            if (name !== undefined) {
                if (name.trim().length === 0) {
                    return next(ApiError.badRequest('Название категории не может быть пустым'));
                }
                
                const trimmedName = name.trim();
                
                if (category.name !== trimmedName) {
                    const existingCategory = await Category.findOne({
                        where: { 
                            name: trimmedName,
                            id_category: { [Op.ne]: id }
                        }
                    });
                    
                    if (existingCategory) {
                        return next(ApiError.conflict('Категория с таким названием уже существует'));
                    }
                    
                    updateData.name = trimmedName;
                }
            }
            
            if (percent !== undefined) {
                if (percent < 0 || percent > 100) {
                    return next(ApiError.badRequest('Процент должен быть в диапазоне от 0 до 100'));
                }
                updateData.percent = percent;
            }
            
            if (Object.keys(updateData).length > 0) {
                await Category.update(updateData, { where: { id_category: id } });
            }
            
            const updatedCategory = await Category.findByPk(id);
            
            return res.json({
                message: 'Категория успешно обновлена',
                category: updatedCategory
            });
            
        } catch (error) {
            return next(ApiError.internal(error.message));
        }
    }

    async delete(req, res, next) {
        try {
            const { id } = req.params;
            
            const category = await Category.findByPk(id, {
                include: [{
                    model: Dishes,
                    attributes: ['id_dishes', 'name']
                }]
            });
            
            if (!category) {
                return next(ApiError.notFound('Категория не найдена'));
            }
            
            if (category.Dishes && category.Dishes.length > 0) {
                return next(ApiError.badRequest(
                    `Невозможно удалить категорию. В ней находится ${category.Dishes.length} блюд. Сначала переместите или удалите блюда.`
                ));
            }
            
            await Category.destroy({ where: { id_category: id } });
            
            return res.json({ 
                message: 'Категория успешно удалена',
                deletedCategory: {
                    id_category: category.id_category,
                    name: category.name
                }
            });
            
        } catch (error) {
            return next(ApiError.internal(error.message));
        }
    }

}

module.exports = new CategoryController();