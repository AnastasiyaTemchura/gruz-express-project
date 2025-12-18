import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../config/database';

interface ApplicationAttributes {
  id: number;
  userId?: number;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  vehicleType: 'gazelle' | 'truck';
  distance: number;
  hasLoaders: boolean;
  approximatePrice: number;
  description?: string;
  status: 'pending' | 'processing' | 'confirmed' | 'completed' | 'cancelled';
  createdAt?: Date;
  updatedAt?: Date;
}

// Сделаем id опциональным для создания
interface ApplicationCreationAttributes extends Optional<ApplicationAttributes, 'id' | 'createdAt' | 'updatedAt'> {}

class Application extends Model<ApplicationAttributes, ApplicationCreationAttributes> implements ApplicationAttributes {
  public id!: number;
  public userId?: number;
  public clientName!: string;
  public clientEmail!: string;
  public clientPhone!: string;
  public vehicleType!: 'gazelle' | 'truck';
  public distance!: number;
  public hasLoaders!: boolean;
  public approximatePrice!: number;
  public description?: string;
  public status!: 'pending' | 'processing' | 'confirmed' | 'completed' | 'cancelled';
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Application.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    clientName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    clientEmail: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        isEmail: true,
      },
    },
    clientPhone: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    vehicleType: {
      type: DataTypes.ENUM('gazelle', 'truck'),
      allowNull: false,
    },
    distance: {
      type: DataTypes.FLOAT,
      allowNull: false,
      validate: {
        min: 0,
      },
    },
    hasLoaders: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
    approximatePrice: {
      type: DataTypes.FLOAT,
      allowNull: false,
      validate: {
        min: 0,
      },
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    status: {
      type: DataTypes.ENUM('pending', 'processing', 'confirmed', 'completed', 'cancelled'),
      defaultValue: 'pending',
      allowNull: false,
    },
  },
  {
    sequelize,
    modelName: 'Application',
    timestamps: true,
  }
);

export default Application;