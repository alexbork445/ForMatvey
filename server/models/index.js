const { Sequelize, DataTypes } = require('sequelize');
const path = require('path');
const sequelize = new Sequelize({ dialect: 'sqlite', storage: path.join(__dirname, '..', 'data', 'mattress-sequelize.db'), logging: false });
const db = { Sequelize, sequelize, DataTypes };
db.User = require('./user')(sequelize, DataTypes);
db.Category = require('./category')(sequelize, DataTypes);
db.Product = require('./product')(sequelize, DataTypes);
db.CartItem = require('./cart')(sequelize, DataTypes);
// associations
db.Category.hasMany(db.Product, { foreignKey: 'categoryId' });
db.Product.belongsTo(db.Category, { foreignKey: 'categoryId' });
db.User.hasMany(db.CartItem, { foreignKey: 'userId' });
db.CartItem.belongsTo(db.User, { foreignKey: 'userId' });
db.Product.hasMany(db.CartItem, { foreignKey: 'productId' });
db.CartItem.belongsTo(db.Product, { foreignKey: 'productId' });
// seed admin and sample data
async function seedIfEmpty() {
  const users = await db.User.count();
  if(users === 0){
    const bcrypt = require('bcrypt');
    const hash = await bcrypt.hash('admin123', 10);
    await db.User.create({ email: 'admin@example.com', passwordHash: hash, name: 'Administrator', role: 'admin' });
    console.log('Seeded admin user: admin@example.com / admin123');
  }
  const prodCount = await db.Product.count();
  if(prodCount === 0){
    const c1 = await db.Category.create({ name: 'Comfort' });
    const c2 = await db.Category.create({ name: 'Ortho' });
    const c3 = await db.Category.create({ name: 'Kids' });
    await db.Product.create({ title: 'Comfort Plus', description: 'Удобный матрас', price: 299.99, categoryId: c1.id, width:160, length:200, height:20 });
    await db.Product.create({ title: 'Ortho Firm', description: 'Ортопедический матрас', price: 399.99, categoryId: c2.id, width:160, length:200, height:24 });
    await db.Product.create({ title: 'Kids Soft', description: 'Детский мягкий', price: 149.99, categoryId: c3.id, width:80, length:190, height:16 });
    console.log('Seeded products and categories');
  }
}
db.seedIfEmpty = seedIfEmpty;
module.exports = db;
