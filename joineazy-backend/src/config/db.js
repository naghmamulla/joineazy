const { Sequelize } = require('sequelize');

require('dotenv').config();

const sequelize = new Sequelize('joineazy', 'postgres', '12102000', {
  host: 'localhost',
  dialect: 'postgres',
  logging:false,
});

const testConnection = async () => {
  try {
    await sequelize.authenticate();
    console.log('✓ Database connection established successfully');
  } catch (error) {
    console.error('✗ Unable to connect to database:', error.message);
    process.exit(1);
  }
};

module.exports = { sequelize, testConnection };