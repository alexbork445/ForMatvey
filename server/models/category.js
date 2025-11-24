module.exports = (sequelize, DataTypes) => {
  const Category = sequelize.define('Category', {
    name: { type: DataTypes.STRING, allowNull: false }
  }, { tableName: 'categories', timestamps: true });
  return Category;
};
