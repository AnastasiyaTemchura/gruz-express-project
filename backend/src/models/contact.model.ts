import { DataTypes, Model } from 'sequelize';
import sequelize from '../config/database';

interface ContactAttributes {
  id: number;
  email: string;
  phone: string;
  address: string;
  workHours: string;
  mapEmbedUrl?: string;
}

class Contact extends Model<ContactAttributes> implements ContactAttributes {
  public id!: number;
  public email!: string;
  public phone!: string;
  public address!: string;
  public workHours!: string;
  public mapEmbedUrl?: string;
}

Contact.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      defaultValue: 1, // Only one contact record
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        isEmail: true,
      },
    },
    phone: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    address: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    workHours: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    mapEmbedUrl: {
      type: DataTypes.STRING,
      allowNull: true,
    },
  },
  {
    sequelize,
    modelName: 'Contact',
  }
);

export default Contact;