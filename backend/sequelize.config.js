require('dotenv').config();
const path = require('path');

module.exports = {
  development: {
    dialect: 'sqlite',
    storage: path.join(__dirname, 'database.sqlite'),
  },
  test: {
    dialect: 'sqlite',
    storage: path.join(__dirname, 'database.test.sqlite'),
  },
  production: {
    dialect: 'sqlite',
    storage: path.join(__dirname, 'database.prod.sqlite'),
  },
};