const { Dishes, Category, Tag, Compound, Ingredients } = require("../db");
const ApiError = require("../error/ApiError");
const { Op } = require("sequelize");
const path = require('path');
const fs = require('fs').promises;

class DishesController {
    
    async get(req, res, next) {
        try {
            const { category, tag, search,} = req.query;
            const whereCondition = {};
            const includeConditions = [];
            
            if (category) {
                whereCondition.id_category = category;
            }
            
            if (tag) {
                whereCondition.id_tag = tag;
            }
            
            if (search) {
                whereCondition.name = {
                    [Op.iLike]: `%${search}%`
                };
            }
            
            includeConditions.push(
                {
                    model: Category,
                    attributes: ['id_category', 'name', 'percent']
                },
                {
                    model: Tag,
                    attributes: ['id_tag', 'name']
                },
                {
                    model: Compound,
                    attributes: ['id_compound'],
                    include: [{
                        model: Ingredients,
                        attributes: ['id_ingredients', 'name']
                    }]
                }
            );
            
            
            const dishes = await Dishes.findAndCountAll({
                where: whereCondition,
                include: includeConditions,
                distinct: true
            });
            
            const formattedDishes = dishes.rows.map(dish => ({
                id_dishes: dish.id_dishes,
                name: dish.name,
                price: dish.price,
                gram: dish.gram,
                percent: dish.percent,
                img: dish.img,
                description: dish.description,
                nv: dish.nv,
                category: dish.Category,
                tag: dish.Tag,
                ingredients: dish.Compounds ? dish.Compounds.map(comp => ({
                    id_ingredients: comp.Ingredient.id_ingredients,
                    name: comp.Ingredient.name
                })) : []
            }));
            
            return res.json({
                dishes: formattedDishes,
            });
            
        } catch (error) {
            return next(ApiError.internal(error.message));
        }
    }

    async getById(req, res, next) {
        try {
            const { id } = req.params;
            
            const dish = await Dishes.findByPk(id, {
                include: [
                    {
                        model: Category,
                        attributes: ['id_category', 'name', 'percent']
                    },
                    {
                        model: Tag,
                        attributes: ['id_tag', 'name']
                    },
                    {
                        model: Compound,
                        attributes: ['id_compound'],
                        include: [{
                            model: Ingredients,
                            attributes: ['id_ingredients', 'name']
                        }]
                    }
                ]
            });
            
            if (!dish) {
                return next(ApiError.notFound('Блюдо не найдено'));
            }
            
            const formattedDish = {
                id_dishes: dish.id_dishes,
                name: dish.name,
                price: dish.price,
                gram: dish.gram,
                percent: dish.percent,
                img: dish.img,
                description: dish.description,
                nv: dish.nv,
                category: dish.Category,
                tag: dish.Tag,
                ingredients: dish.Compounds ? dish.Compounds.map(comp => ({
                    id_ingredients: comp.Ingredient.id_ingredients,
                    name: comp.Ingredient.name
                })) : []
            };
            
            return res.json(formattedDish);
            
        } catch (error) {
            return next(ApiError.internal(error.message));
        }
    }

    async create(req, res, next) {
        try {
            const { 
                name, 
                price, 
                gram, 
                percent, 
                id_category, 
                id_tag, 
                description, 
                nv
            } = req.body;

            let ingredientsArray =
                req.body["ingredients[]"]
                    ? (Array.isArray(req.body["ingredients[]"])
                        ? req.body["ingredients[]"]
                        : [req.body["ingredients[]"]])
                    : req.body.ingredients
                        ? (Array.isArray(req.body.ingredients)
                            ? req.body.ingredients
                            : [req.body.ingredients])
                        : [];

            if (!name || !price || !gram) {
                return next(ApiError.badRequest('Название, цена и вес обязательны для заполнения'));
            }
            
            const existingDish = await Dishes.findOne({
                where: { name: name.trim() }
            });
            
            if (existingDish) {
                return next(ApiError.conflict('Блюдо с таким названием уже существует'));
            }
            
            let imagePath = null;
            if (req.files && req.files.img) {
                const { img } = req.files;

                const allowedExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.webp'];
                const fileExtension = path.extname(img.name).toLowerCase();
                
                if (!allowedExtensions.includes(fileExtension)) {
                    return next(ApiError.badRequest('Недопустимый формат изображения'));
                }
                
                const fileName = `dish_${Date.now()}${fileExtension}`;
                const uploadPath = path.join(__dirname, '..', 'static', 'dishes', fileName);
                const dishesDir = path.join(__dirname, '..', 'static', 'dishes');
                
                await fs.mkdir(dishesDir, { recursive: true });
                await img.mv(uploadPath);
                
                imagePath = `dishes/${fileName}`;
            }
            
            const dish = await Dishes.create({
                name: name.trim(),
                price: parseInt(price),
                gram: parseInt(gram),
                percent: percent ? parseInt(percent) : null,
                id_category: id_category || null,
                id_tag: id_tag || null,
                img: imagePath,
                description: description || null,
                nv: nv || null
            });

            if (ingredientsArray.length > 0) {
                const compoundRecords = ingredientsArray.map(ingredientId => ({
                    id_dishes: dish.id_dishes,
                    id_ingredients: ingredientId
                }));

                await Compound.bulkCreate(compoundRecords);
            }
            
            const fullDish = await Dishes.findByPk(dish.id_dishes, {
                include: [
                    {
                        model: Category,
                        attributes: ['id_category', 'name', 'percent']
                    },
                    {
                        model: Tag,
                        attributes: ['id_tag', 'name']
                    },
                    {
                        model: Compound,
                        attributes: ['id_compound'],
                        include: [{
                            model: Ingredients,
                            attributes: ['id_ingredients', 'name']
                        }]
                    }
                ]
            });
            
            return res.status(201).json({
                message: 'Блюдо успешно создано',
                dish: fullDish
            });
            
        } catch (error) {
            return next(ApiError.internal(error.message));
        }
    }



    async update(req, res, next) {
        try {
            const { id } = req.params;
            const { 
                name, 
                price, 
                gram, 
                percent, 
                id_category, 
                id_tag, 
                description, 
                nv
            } = req.body;

            let ingredientsArray =
                req.body["ingredients[]"]
                    ? (Array.isArray(req.body["ingredients[]"])
                        ? req.body["ingredients[]"]
                        : [req.body["ingredients[]"]])
                    : req.body.ingredients
                        ? (Array.isArray(req.body.ingredients)
                            ? req.body.ingredients
                            : [req.body.ingredients])
                        : [];

            const dish = await Dishes.findByPk(id);
            if (!dish) {
                return next(ApiError.notFound('Блюдо не найдено'));
            }
            
            const updateData = {};
            let oldImagePath = null;
            
            if (name !== undefined) {
                if (name.trim().length === 0) {
                    return next(ApiError.badRequest('Название не может быть пустым'));
                }
                
                if (dish.name !== name.trim()) {
                    const existingDish = await Dishes.findOne({
                        where: { 
                            name: name.trim(),
                            id_dishes: { [Op.ne]: id }
                        }
                    });
                    
                    if (existingDish) {
                        return next(ApiError.conflict('Блюдо с таким названием уже существует'));
                    }
                    
                    updateData.name = name.trim();
                }
            }
            
            if (price !== undefined) updateData.price = parseInt(price);
            if (gram !== undefined) updateData.gram = parseInt(gram);
            if (percent !== undefined) updateData.percent = percent ? parseInt(percent) : null;
            if (id_category !== undefined) updateData.id_category = id_category || null;
            if (id_tag !== undefined) updateData.id_tag = id_tag || null;
            if (description !== undefined) updateData.description = description;
            if (nv !== undefined) updateData.nv = nv;
            
            if (req.files && req.files.img) {
                const { img } = req.files;
                
                const allowedExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.webp'];
                const fileExtension = path.extname(img.name).toLowerCase();
                
                if (!allowedExtensions.includes(fileExtension)) {
                    return next(ApiError.badRequest('Недопустимый формат изображения'));
                }

                if (dish.img) {
                    oldImagePath = path.join(__dirname, '..', 'static', dish.img);
                }
                
                const fileName = `dish_${id}_${Date.now()}${fileExtension}`;
                const uploadPath = path.join(__dirname, '..', 'static', 'dishes', fileName);
                const dishesDir = path.join(__dirname, '..', 'static', 'dishes');
                
                await fs.mkdir(dishesDir, { recursive: true });
                await img.mv(uploadPath);
                
                updateData.img = `dishes/${fileName}`;
            }
            
            if (Object.keys(updateData).length > 0) {
                await Dishes.update(updateData, { where: { id_dishes: id } });
                
                if (oldImagePath) {
                    try {
                        await fs.unlink(oldImagePath);
                    } catch (unlinkError) {
                        console.log('Не удалось удалить старую картинку:', unlinkError.message);
                    }
                }
            }
            
            if (req.body.ingredients !== undefined || req.body["ingredients[]"] !== undefined) {
                await Compound.destroy({ where: { id_dishes: id } });

                if (ingredientsArray.length > 0) {
                    const compoundRecords = ingredientsArray.map(ingredientId => ({
                        id_dishes: id,
                        id_ingredients: ingredientId
                    }));
                    
                    await Compound.bulkCreate(compoundRecords);
                }
            }
            
            const updatedDish = await Dishes.findByPk(id, {
                include: [
                    {
                        model: Category,
                        attributes: ['id_category', 'name', 'percent']
                    },
                    {
                        model: Tag,
                        attributes: ['id_tag', 'name']
                    },
                    {
                        model: Compound,
                        attributes: ['id_compound'],
                        include: [{
                            model: Ingredients,
                            attributes: ['id_ingredients', 'name']
                        }]
                    }
                ]
            });
            
            return res.json({
                message: 'Блюдо успешно обновлено',
                dish: updatedDish
            });
            
        } catch (error) {
            return next(ApiError.internal(error.message));
        }
    }


    async delete(req, res, next) {
        try {
            const { id } = req.params;
            
            const dish = await Dishes.findByPk(id, {
                include: [{
                    model: Compound,
                    attributes: ['id_compound']
                }]
            });
            
            if (!dish) {
                return next(ApiError.notFound('Блюдо не найдено'));
            }

            let imagePath = null;
            if (dish.img) {
                imagePath = path.join(__dirname, '..', 'static', dish.img);
            }

            await Compound.destroy({ where: { id_dishes: id } });
            await Dishes.destroy({ where: { id_dishes: id } });

            if (imagePath) {
                try {
                    await fs.unlink(imagePath);
                } catch (unlinkError) {
                    console.log('Не удалось удалить картинку:', unlinkError.message);
                }
            }
            
            return res.json({
                message: 'Блюдо успешно удалено',
                deletedDish: {
                    id_dishes: dish.id_dishes,
                    name: dish.name
                }
            });
            
        } catch (error) {
            return next(ApiError.internal(error.message));
        }
    }
}

module.exports = new DishesController();