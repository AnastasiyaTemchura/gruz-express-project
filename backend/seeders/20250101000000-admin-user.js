'use strict';
const bcrypt = require('bcryptjs');

module.exports = {
  async up(queryInterface, Sequelize) {
    const hashedAdminPassword = bcrypt.hashSync('Admin123!', 10);
    const hashedManagerPassword = bcrypt.hashSync('Manager123!', 10);
    const hashedClientPassword = bcrypt.hashSync('Client123!', 10);

    await queryInterface.bulkInsert('Users', [
      {
        email: 'admin@gruzexpress.ru',
        password: hashedAdminPassword,
        name: 'Администратор',
        role: 'admin',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        email: 'manager@gruzexpress.ru',
        password: hashedManagerPassword,
        name: 'Менеджер',
        role: 'manager',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        email: 'client@test.ru',
        password: hashedClientPassword,
        name: 'Тестовый Клиент',
        role: 'client',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Users', null, {});
  },
};