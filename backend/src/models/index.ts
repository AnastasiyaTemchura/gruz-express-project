import sequelize from '../config/database';
import User from './user.model';
import Application from './application.model';
import Service from './service.model';
import Portfolio from './portfolio.model';
import Contact from './contact.model';

// Define associations
User.hasMany(Application, { foreignKey: 'userId' });
Application.belongsTo(User, { foreignKey: 'userId' });

// Sync models
const syncDatabase = async () => {
  try {
    await sequelize.sync({ alter: process.env.NODE_ENV === 'development' });
    console.log('✅ Database synced successfully');
  } catch (error) {
    console.error('❌ Database sync failed:', error);
  }
};

export { sequelize, User, Application, Service, Portfolio, Contact, syncDatabase };