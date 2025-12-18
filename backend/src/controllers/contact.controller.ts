import { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import { Contact } from '../models';

export const getContacts = async (req: Request, res: Response) => {
  try {
    let contact = await Contact.findByPk(1);
    
    if (!contact) {
      // Create default contact info if not exists
      contact = await Contact.create({
        id: 1,
        email: 'info@gruzexpress.ru',
        phone: '+7 (999) 123-45-67',
        address: 'г. Москва, ул. Грузовая, д. 10',
        workHours: 'Пн-Пт: 9:00-18:00, Сб: 10:00-16:00',
        mapEmbedUrl: 'https://www.google.com/maps/embed?...',
      });
    }
    
    res.json(contact);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

export const updateContacts = async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    let contact = await Contact.findByPk(1);
    
    if (contact) {
      await contact.update(req.body);
    } else {
      contact = await Contact.create({ id: 1, ...req.body });
    }
    
    res.json(contact);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};