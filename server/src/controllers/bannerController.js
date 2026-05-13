const { Banner } = require("../db");
const ApiError = require("../error/ApiError");
const { Op } = require("sequelize");
const path = require('path'); 
const fs = require('fs').promises; 

class BannerController {
    
    async get(req, res, next) {
        try {
            const banners = await Banner.findAll({});
            return res.json(banners); 
        } catch (error) {
            return next(ApiError.internal(error.message));
        }
    }

    async update(req, res, next) {
        try {
            if (!req.files || !req.files.img) {
                return next(ApiError.badRequest('Изображение не предоставлено'));
            }

            const { img } = req.files; 
            const id = 1; 

            const banner = await Banner.findOne({ where: { id_banner: id } });
            if (!banner) {
                return next(ApiError.notFound('Баннер не найден'));
            }

            const allowedExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.webp'];
            const fileExtension = path.extname(img.name).toLowerCase();

            if (!allowedExtensions.includes(fileExtension)) {
                return next(ApiError.badRequest('Недопустимый формат изображения'));
            }

            if (img.size > 5 * 1024 * 1024) {
                return next(ApiError.badRequest('Размер изображения не должен превышать 5MB'));
            }

            const fileName = `banner_${id}_${Date.now()}${fileExtension}`;
            const bannerDir = path.join(__dirname, '..', 'static', 'banner'); 
            const uploadPath = path.join(bannerDir, fileName);

            let oldImagePath = null;
            if (banner.img) {
                oldImagePath = path.join(__dirname, '..', 'static', banner.img);
            }

            await fs.mkdir(bannerDir, { recursive: true });

            await img.mv(uploadPath);

            await Banner.update(
                { img: `banner/${fileName}` }, 
                { where: { id_banner: id } }
            );

            if (oldImagePath) {
                try {
                    await fs.unlink(oldImagePath);
                } catch (unlinkError) {
                    console.log('Старый файл не найден или уже удален');
                }
            }

            const updatedBanner = await Banner.findOne({ where: { id_banner: id } });
            return res.json(updatedBanner);

         } catch (error) {
            return next(ApiError.internal(error.message));
        }
    }
}

module.exports = new BannerController();