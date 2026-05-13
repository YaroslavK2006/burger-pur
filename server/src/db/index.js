const sequelize = require('./models');
const { DataTypes } = require('sequelize');

const User = sequelize.define('User', {
    id_user: { 
        type: DataTypes.INTEGER, 
        primaryKey: true, 
        autoIncrement: true 
    },
    name: DataTypes.STRING(30),
    password: DataTypes.STRING(250),
    phone: DataTypes.STRING(30),
    city: DataTypes.STRING(10),
    email: DataTypes.STRING(50),
    img:{ 
        type: DataTypes.STRING(100),
        allowNull: true
    },
    id_role: {
        type: DataTypes.INTEGER,
        allowNull: true
    },
}, { 
    tableName: 'user', 
    timestamps: true 
});

const Role = sequelize.define('Role', {
    id_role: { 
        type: DataTypes.INTEGER, 
        primaryKey: true, 
        autoIncrement: true 
    },
    name: DataTypes.STRING(30)
}, { 
    tableName: 'role', 
    timestamps: false 
});

const Tag = sequelize.define('Tag', {
    id_tag: { 
        type: DataTypes.INTEGER, 
        primaryKey: true, 
        autoIncrement: true 
    },
    name: DataTypes.STRING(30)
}, { 
    tableName: 'tag', 
    timestamps: false 
});

const Category = sequelize.define('Category', {
    id_category: { 
        type: DataTypes.INTEGER, 
        primaryKey: true, 
        autoIncrement: true 
    },
    name: DataTypes.STRING(30),
    percent: DataTypes.INTEGER,
}, { 
    tableName: 'category', 
    timestamps: false 
});

const Status = sequelize.define('Status', {
    id_status: { 
        type: DataTypes.INTEGER, 
        primaryKey: true, 
        autoIncrement: true 
    },
    name: DataTypes.STRING(30)
}, { 
    tableName: 'status', 
    timestamps: false 
});

const SlidesImg = sequelize.define('SlidesImg', {
    id_slide: { 
        type: DataTypes.INTEGER, 
        primaryKey: true, 
        autoIncrement: true 
    },
    img: DataTypes.STRING(70)
}, { 
    tableName: 'slideImg', 
    timestamps: false 
});

const Ingredients = sequelize.define('Ingredients', {
    id_ingredients: { 
        type: DataTypes.INTEGER, 
        primaryKey: true, 
        autoIncrement: true 
    },
    name: DataTypes.STRING(70)
}, { 
    tableName: 'ingredients', 
    timestamps: false 
});

const Dishes = sequelize.define('Dishes', {
    id_dishes: { 
        type: DataTypes.INTEGER, 
        primaryKey: true, 
        autoIncrement: true 
    },
    name: DataTypes.STRING(70),
    price: DataTypes.INTEGER,
    gram: DataTypes.INTEGER,
    percent: DataTypes.INTEGER,
    id_category: {
        type: DataTypes.INTEGER,
        allowNull: true
    },
    id_tag: {
        type: DataTypes.INTEGER,
        allowNull: true
    },
    img: DataTypes.STRING(70),
    description: DataTypes.TEXT,
    nv: DataTypes.TEXT,
}, { 
    tableName: 'dishes', 
    timestamps: false 
});

const OrderCustomer = sequelize.define('OrderCustomer', {
    id_customer: { 
        type: DataTypes.INTEGER, 
        primaryKey: true, 
        autoIncrement: true 
    },
    name: {
        type: DataTypes.STRING(70),
        allowNull: false
    },
    phone: {
        type: DataTypes.STRING(20),
        allowNull: false
    },
    email: {
        type: DataTypes.STRING(50),
        allowNull: true
    },
    address: {
        type: DataTypes.STRING(100),
        allowNull: false
    },
}, { 
    tableName: 'order_customer', 
    timestamps: false 
});

const Orders = sequelize.define('Orders', {
    id_orders: { 
        type: DataTypes.INTEGER, 
        primaryKey: true, 
        autoIncrement: true 
    },
    orders: {
        type: DataTypes.JSON,
        allowNull: false
    }, 
    comment: DataTypes.TEXT,
    id_user: {
        type: DataTypes.INTEGER,
        allowNull: true 
    },
    id_customer: {
        type: DataTypes.INTEGER,
        allowNull: true
    },
    id_status: {
        type: DataTypes.INTEGER,
        defaultValue: 1 
    }
}, { 
    tableName: 'orders', 
    timestamps: true 
});

const Compound = sequelize.define('Compound', {
    id_compound: { 
        type: DataTypes.INTEGER, 
        primaryKey: true, 
        autoIncrement: true 
    },
    id_ingredients: {
        type: DataTypes.INTEGER,
        allowNull: true
    },
    id_dishes: {
        type: DataTypes.INTEGER,
        allowNull: true
    },
}, { 
    tableName: 'compound', 
    timestamps: false 
});

const Banner = sequelize.define('Banner', {
    id_banner: { 
        type: DataTypes.INTEGER, 
        primaryKey: true, 
        autoIncrement: true 
    },
    img: DataTypes.STRING(70),
}, { 
    tableName: 'banner', 
    timestamps: false 
});

User.belongsTo(Role, { foreignKey: 'id_role' });
Role.hasMany(User, { foreignKey: 'id_role' });

Dishes.belongsTo(Category, { foreignKey: 'id_category' });
Category.hasMany(Dishes, { foreignKey: 'id_category' });

Dishes.belongsTo(Tag, { foreignKey: 'id_tag' });
Tag.hasMany(Dishes, { foreignKey: 'id_tag' });

Orders.belongsTo(User, { foreignKey: 'id_user' });
User.hasMany(Orders, { foreignKey: 'id_user' });

Orders.belongsTo(OrderCustomer, { foreignKey: 'id_customer' });
OrderCustomer.hasMany(Orders, { foreignKey: 'id_customer' });

Orders.belongsTo(Status, { foreignKey: 'id_status' });
Status.hasMany(Orders, { foreignKey: 'id_status' });

Compound.belongsTo(Ingredients, { foreignKey: 'id_ingredients' });
Ingredients.hasMany(Compound, { foreignKey: 'id_ingredients' });

Compound.belongsTo(Dishes, { foreignKey: 'id_dishes' });
Dishes.hasMany(Compound, { foreignKey: 'id_dishes' });



module.exports = {
    User,
    Role,
    Tag,
    Category,
    Status,
    SlidesImg,
    Ingredients,
    Dishes,
    OrderCustomer,
    Orders,
    Compound,
    Banner,
    sequelize
};