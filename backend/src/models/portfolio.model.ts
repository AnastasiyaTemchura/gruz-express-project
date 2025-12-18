import { DataTypes, Model } from 'sequelize';
import sequelize from '../config/database';

interface PortfolioAttributes {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
  clientName: string;
  serviceType: string;
  completedAt: Date;
  rating: number;
  testimonial?: string;
}

class Portfolio extends Model<PortfolioAttributes> implements PortfolioAttributes {
  public id!: number;
  public title!: string;
  public description!: string;
  public imageUrl!: string;
  public clientName!: string;
  public serviceType!: string;
  public completedAt!: Date;
  public rating!: number;
  public testimonial?: string;
}

Portfolio.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    imageUrl: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    clientName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    serviceType: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    completedAt: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    rating: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        min: 1,
        max: 5,
      },
    },
    testimonial: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  },
  {
    sequelize,
    modelName: 'Portfolio',
  }
);

export default Portfolio;