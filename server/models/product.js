module.exports = (sequelize, DataTypes) => {
  const Product = sequelize.define('Product', {
    title: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.TEXT },
    price: { type: DataTypes.FLOAT, allowNull: false },
    width: { type: DataTypes.INTEGER },
    length: { type: DataTypes.INTEGER },
    height: { type: DataTypes.INTEGER }
  }, { tableName: 'products', timestamps: true });
  return Product;
};
