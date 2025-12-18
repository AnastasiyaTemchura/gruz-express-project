'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('Services', [
      {
        title: 'Квартирный переезд',
        description: 'Полный переезд квартиры с упаковкой и погрузкой',
        price: 15000,
        category: 'Переезды',
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        title: 'Офисный переезд',
        description: 'Переезд офиса с оборудованием и мебелью',
        price: 30000,
        category: 'Переезды',
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        title: 'Грузоперевозки по городу',
        description: 'Перевозка грузов в пределах города',
        price: 2000,
        category: 'Перевозки',
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        title: 'Междугородние перевозки',
        description: 'Перевозка грузов между городами',
        price: 10000,
        category: 'Перевозки',
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Services', null, {});
  },
};