const { Tag, Dishes } = require("../db");
const ApiError = require("../error/ApiError");

class TagController {
    async get (req, res, next){
        try{
            const tags = await Tag.findAll()
            return  res.json(tags);
        }catch(error){
            return next(ApiError.internal(error.message));
        }
    }

    async create (req,res,next){
        try{
            const {name} = req.body
            if (!name || name.trim().length === 0) {
                return next(ApiError.badRequest('Название тега не может быть пустым'));
            }
            const tag = await Tag.findOne({where:{name}})
            if(tag){
                return next(ApiError.conflict('Тег с таким именем уже существует'));
            }
            const newTag = await Tag.create({name})
            return res.json(newTag);
        }catch(error){
            return next(ApiError.internal(error.message));
        }
    }

    async update (req, res, next){
        try{
            const {id} = req.params
            const {name} = req.body
            if (!name || name.trim().length === 0) {
                return next(ApiError.badRequest('Название тега не может быть пустым'));
            }
            const tag = await Tag.findByPk(id)
            if (tag.name !== name) {
                const existingTag = await Tag.findOne({ 
                    where: { name: name } 
                });
                
                if (existingTag) {
                    return next(ApiError.conflict('Тег с таким именем уже существует'));
                }
            }
            if(!tag){
                return next(ApiError.notFound('Тег не найден'));
            }
            tag.name = name
            await tag.save()
            return res.json(tag);

        }catch(error){
            return next(ApiError.internal(error.message));
        }
    }

    async delete (req, res, next){
        try{
            const {id} = req.params
            const tag = await Tag.findOne({where:{id_tag:id}})
            if(!tag){
                return next(ApiError.notFound('Тег не найден'));
            }
            await Dishes.update({id_tag:null},{where:{id_tag:id}})
            await tag.destroy()
            return res.json({message:'Тег успешно удален'});
        }
        catch(error){
            return next(ApiError.internal(error.message));
        }
    }
}

module.exports = new TagController();