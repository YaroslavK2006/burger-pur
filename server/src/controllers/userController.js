const ApiError = require('../error/ApiError');
const {User, Orders, OrderCustomer, Role} = require('../db');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const fs = require('fs').promises;
const path = require('path');
const { Op } = require("sequelize");

class UserController {
    async getUserID(req, res, next) {
        try {
            if (!req.headers.authorization) {
                return next(ApiError.unauthorized('Токен не предоставлен'));
            }

            const token = req.headers.authorization.split(' ')[1];
            const decoded = jwt.verify(token, process.env.SECRET_KEY);
            const id = decoded.id;

            const user = await User.findOne({
                where: { id_user: id },
                attributes: { exclude: ['password'] },
                include: [
                    {
                        model: Role,
                        attributes: ['name']
                    },
                ]
            });

            if (!user) {
                return next(ApiError.notFound('Пользователь не найден'));
            }

            return res.json(user);

        } catch (error) {
            if (error.name === 'JsonWebTokenError') {
                return next(ApiError.unauthorized('Неверный токен'));
            }
            if (error.name === 'TokenExpiredError') {
                return next(ApiError.unauthorized('Токен истек'));
            }
            return next(ApiError.internal(error.message));
        }
    }

    async registration(req, res, next) {
    try {
        const { name, password, phone, city, email } = req.body;

        if (!name || !password || !phone || !city || !email) {
            return next(ApiError.badRequest('Все поля обязательны для заполнения'));
        }

        const candidate = await User.findOne({ where: { email } });
        if (candidate) {
            return next(ApiError.badRequest('Пользователь с таким email уже существует'));
        }

        const hashedPassword = await bcrypt.hash(password, 5);

        const user = await User.create({
            name: name, 
            password: hashedPassword,
            phone: phone,
            city: city,
            email: email,
            img: "users/profile.jpg",
            id_role: 2 
        });


        const token = jwt.sign(
            { id: user.id_user, role: user.id_role, name: user.name }, 
            process.env.SECRET_KEY,
            { expiresIn: '24h' }
        );

        return res.json({
            token,
            user: {
                id_user: user.id_user,
                name: user.name, 
                email: user.email,
                phone: user.phone,
                city: user.city,
                id_role: user.id_role,
                image: user.img
            }
        });
    } catch (error) {
        return next(ApiError.badRequest(error.message));
    }
}

    async login(req, res, next){
        try{
            const {email, password} = req.body

            if(!email || !password){
                return next(ApiError.unauthorized('Не все данные представлены'))
            }

            const user = await User.findOne({where: {email}})

            if(!user){
                return next(ApiError.notFound('Пользователь не найден'))
            }

            const comparePassword = bcrypt.compareSync(password, user.password)

            if(!comparePassword){
                return next(ApiError.unauthorized('Указан неверный пароль или email'))
            }

            const token = jwt.sign({
                id: user.id_user,
                role: user.id_role
            },
            process.env.SECRET_KEY,
            {
                expiresIn : '24h'
            })
            return res.json({token})
        }catch(error){
            return next(ApiError.internal(error.message))
        }

    }

    async checkUser(req,res,next){
        try{
            if(!req.user?.id_user){
                return next(ApiError.unauthorized('Токен не содержит ID пользователя'))
            }
            const user = await User.findByPk(req.user.id_user, {
                attributes: ['id_user', 'email', 'phone', 'id_role']
            });
            if(!user){
                return next(ApiError.notFound('Пользователь не найден в базе'))
            }
            const newToken = jwt.sign(
                { id: user.id_user, role: user.id_role }, 
                process.env.SECRET_KEY,
                { expiresIn: '24h' }
            );
              
            return res.json({ 
                token: newToken,
                user: {
                    id: user.id_user, 
                    phone: user.phone,
                    email: user.email,
                    role: user.id_role,
                    image : user.img
                }
            })
        }catch(error){
            return next(ApiError.internal(error.message))
        }
    }

    async delete(req, res, next) {
        try{
            const token = req.headers.authorization.split(' ')[1];
            const decoded = jwt.verify(token, process.env.SECRET_KEY);
            const id = decoded.id;
            const user = await User.findOne({where:{id_user:id}});

            if (!user) {
                return next(ApiError.notFound('Пользователь не найден'));
            }
            let imagePath = null;
            if (user.img) {
                imagePath = path.join(__dirname, '..', 'static', user.img);
            }
            await User.destroy({where:{id_user:id}})
            if(user.img != "users/profile.jpg"){
                if (imagePath) {
                    try {
                        await fs.unlink(imagePath);
                    } catch (unlinkError) {
                        console.log('Не удалось удалить аватарку:', unlinkError.message);
                    }
                }   
            }
           
            return res.json({ message: 'Пользователь успешно удален' });
        }catch(error){
            return next(ApiError.internal(error.message))
        }
    }

    async update(req, res, next) {
        try {
            const token = req.headers.authorization.split(' ')[1];
            const decoded = jwt.verify(token, process.env.SECRET_KEY);
            const id = decoded.id;
            
            const { phone, city, email, name } = req.body; 
            const user = await User.findOne({ where: { id_user: id } });

            if (!user) {
                return next(ApiError.notFound('Пользователь не найден'));
            }

            let oldImagePath = null;
            let updateData = {};

            if (req.files && req.files.img) {
                const { img } = req.files;
                
                const allowedExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.webp'];
                const fileExtension = path.extname(img.name).toLowerCase();
                
                if (!allowedExtensions.includes(fileExtension)) {
                    return next(ApiError.badRequest('Недопустимый формат изображения. Разрешены: JPG, PNG, GIF, WEBP'));
                }

                if (user.img && user.img !== "users/profile.jpg") {
                    oldImagePath = path.join(__dirname, '..', 'static', user.img);
                }

                const fileName = `user_${id}_${Date.now()}${fileExtension}`;
                const uploadPath = path.join(__dirname, '..', 'static', 'users', fileName);

                const usersDir = path.join(__dirname, '..', 'static', 'users');
                if(user.img != "users/profile.jpg"){
                    await fs.mkdir(usersDir, { recursive: true });
                }
                
                
                await img.mv(uploadPath);

                updateData.img = `users/${fileName}`;
            }

            if (phone !== undefined) updateData.phone = phone;
            if (city !== undefined) updateData.city = city;
            if (name !== undefined) updateData.name = name; 
            
            if (email !== undefined) {
                if (email !== user.email) {
                    const existingUser = await User.findOne({ 
                        where: { 
                            email: email,
                            id_user: { [Op.ne]: id }
                        } 
                    });
                    
                    if (existingUser) {
                        if (req.files && req.files.img) {
                            const newImagePath = path.join(__dirname, '..', 'static', updateData.img);
                            await fs.unlink(newImagePath).catch(() => {});
                        }
                        return next(ApiError.badRequest('Email уже используется другим пользователем'));
                    }
                }
                updateData.email = email;
            }

            if (Object.keys(updateData).length > 0) {
                await User.update(updateData, { where: { id_user: id } });
                if (oldImagePath) {
                    try {
                        await fs.unlink(oldImagePath);
                        console.log('Старая аватарка удалена:', oldImagePath);
                    } catch (unlinkError) {
                        console.log('Не удалось удалить старую аватарку:', unlinkError.message);
                    }
                }
            }

            const updatedUser = await User.findOne({
                where: { id_user: id },
                attributes: { exclude: ['password'] },
                include: [
                    {
                        model: Role,
                        attributes: ['name']
                    },
                ]
            });

            return res.json({
                message: 'Данные успешно обновлены',
                user: updatedUser
            });

        } catch (error) {
            if (req.files && req.files.img && updateData.img) {
                const newImagePath = path.join(__dirname, '..', 'static', updateData.img);
                await fs.unlink(newImagePath).catch(() => {});
            }
            return next(ApiError.internal(error.message));
        }
    }

}

module.exports = new UserController()