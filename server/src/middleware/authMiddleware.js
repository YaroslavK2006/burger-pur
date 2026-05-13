const jwt = require('jsonwebtoken');
const { User } = require('../db/index');

module.exports = function (allowedRoles) {
    const roles = Array.isArray(allowedRoles) 
        ? allowedRoles 
        : typeof allowedRoles === 'string' 
            ? allowedRoles.split(' ').map(Number)
            : [allowedRoles];

    return async function (req, res, next) {
        if (req.method === "OPTIONS") {
            return next();
        }

        try {
            const token = req.headers.authorization?.split(' ')[1];
            const decoded = jwt.verify(token, process.env.SECRET_KEY);
            
            if (!decoded.id || !decoded.role) {
                return res.status(401).json({ message: 'Неверная структура токена' });
            }

            const user = await User.findOne({ where: { id_user: decoded.id } });
            
            if (!user) {
                return res.status(404).json({ message: 'Пользователь не найден' });
            }
            
            if (decoded.role !== user.id_role) {
                return res.status(403).json({ message: 'Конфликт данных: роль не совпадает' });
            }
            
            if (!roles.includes(decoded.role)) {
                return res.status(403).json({ message: 'Недостаточно прав' });
            }
            
            req.user = {
                id_user: decoded.id,
                role: decoded.role,
                isGuest: false,
                ...user.get({ plain: true })
            };
            console.log(decoded);
            
            next();
        } catch (e) {
            console.error('Ошибка аутентификации:', e);
            
            if (e.name === 'TokenExpiredError') {
                return res.status(401).json({ message: 'Токен истёк' });
            }
            if (e.name === 'JsonWebTokenError') {
                return res.status(401).json({ message: 'Неверный токен' });
            }
            
            return res.status(500).json({ message: 'Ошибка аутентификации' });
        }
    };
};