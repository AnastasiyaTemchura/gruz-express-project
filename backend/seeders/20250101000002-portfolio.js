'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('Portfolios', [
      {
        title: 'Переезд IT компании',
        description: 'Переезд офиса на 50 сотрудников в новый бизнес-центр',
        imageUrl: 'https://via.placeholder.com/400x300',
        clientName: 'ООО "ТехноПарк"',
        serviceType: 'Офисный переезд',
        completedAt: new Date('2024-11-15'),
        rating: 5,
        testimonial: 'Отличная работа! Все быстро и качественно.',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        title: 'Доставка оборудования',
        description: 'Транспортировка медицинского оборудования в больницу',
        imageUrl: 'https://via.placeholder.com/400x300',
        clientName: 'Городская больница №1',
        serviceType: 'Междугородние перевозки',
        completedAt: new Date('2024-10-20'),
        rating: 5,
        testimonial: 'Оборудование доставлено в целости и сохранности.',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Portfolios', null, {});
  },
};