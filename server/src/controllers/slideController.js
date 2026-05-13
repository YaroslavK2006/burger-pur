const { SlidesImg } = require("../db");
const ApiError = require("../error/ApiError");
const fs = require('fs').promises;
const path = require('path');

class SlideController {
    async get(req, res, next) {
        try {
            const slides = await SlidesImg.findAll(); 
            return res.json(slides);
        } catch (error) {
            return next(ApiError.internal(error.message));
        }
    }

    async create(req, res, next) {
        try {
            if (!req.files || !req.files.img) {
                return next(ApiError.badRequest('Изображение слайда не предоставлено'));
            }
            
            const { img } = req.files;
            const allowedExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.webp'];
            const fileExtension = path.extname(img.name).toLowerCase();

            if (!allowedExtensions.includes(fileExtension)) {
                return next(ApiError.badRequest('Недопустимый формат изображения. Разрешены: JPG, PNG, GIF, WEBP'));
            }

            if (img.size > 5 * 1024 * 1024) {
                return next(ApiError.badRequest('Размер изображения не должен превышать 5MB'));
            }

            const fileName = `slide_${Date.now()}${fileExtension}`;
            const uploadPath = path.join(__dirname, '..', 'static', 'slides', fileName);
            const slidesDir = path.join(__dirname, '..', 'static', 'slides');

            await fs.mkdir(slidesDir, { recursive: true });
            await img.mv(uploadPath);

            const slide = await SlidesImg.create({ img: `slides/${fileName}` }); // Исправлено: поле img вместо fileName

            return res.json(slide);

        } catch (error) {
            return next(ApiError.internal(error.message));
        }
    }

    async delete(req, res, next) {
        try {
            const { id } = req.params;
            const slide = await SlidesImg.findOne({ where: { id_slide: id } });
            
            if (!slide) {
                return next(ApiError.notFound('Слайд не найден'));
            }

            if (slide.img) {
                const imagePath = path.join(__dirname, '..', 'static', slide.img);
                try {
                    await fs.unlink(imagePath);
                } catch (unlinkError) {
                    console.log('Не удалось удалить файл:', unlinkError.message);
                }
            }

            await SlidesImg.destroy({ where: { id_slide: id } });
            return res.json({ message: `Слайд ${id} удален` }); 

        } catch (error) {
            return next(ApiError.internal(error.message));
        }
    }

    async update(req, res, next) {
        try {
            const { id } = req.params;
            
            if (!req.files || !req.files.img) {
                return next(ApiError.badRequest('Изображение слайда не предоставлено'));
            }

            const slide = await SlidesImg.findOne({ where: { id_slide: id } });
            if (!slide) {
                return next(ApiError.notFound('Слайд не найден'));
            }

            const { img } = req.files; 
            const allowedExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.webp'];
            const fileExtension = path.extname(img.name).toLowerCase();

            if (!allowedExtensions.includes(fileExtension)) {
                return next(ApiError.badRequest('Недопустимый формат изображения. Разрешены: JPG, PNG, GIF, WEBP'));
            }

            if (img.size > 5 * 1024 * 1024) {
                return next(ApiError.badRequest('Размер изображения не должен превышать 5MB'));
            }

            const fileName = `slide_${id}_${Date.now()}${fileExtension}`;
            const uploadPath = path.join(__dirname, '..', 'static', 'slides', fileName);
            const slidesDir = path.join(__dirname, '..', 'static', 'slides');

            let oldImagePath = null;
            if (slide.img) {
                oldImagePath = path.join(__dirname, '..', 'static', slide.img);
            }

            await fs.mkdir(slidesDir, { recursive: true });
            await img.mv(uploadPath);

            await SlidesImg.update(
                { img: `slides/${fileName}` }, 
                { where: { id_slide: id } }
            );

            if (oldImagePath) {
                try {
                    await fs.unlink(oldImagePath);
                } catch (unlinkError) {
                    console.log('Не удалось удалить старый файл:', unlinkError.message);
                }
            }

            const updatedSlide = await SlidesImg.findOne({ where: { id_slide: id } });
            return res.json(updatedSlide);

        } catch (error) {
            return next(ApiError.internal(error.message));
        }
    }
}

module.exports = new SlideController();