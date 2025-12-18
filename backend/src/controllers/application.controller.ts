import { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import { Application, User } from '../models';
import { AuthRequest } from '../middleware/auth.middleware';

export const createApplication = async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const {
    clientName,
    clientEmail,
    clientPhone,
    vehicleType,
    distance,
    hasLoaders,
    description,
  } = req.body;

  try {
    // Calculate price
    const basePrice = vehicleType === 'gazelle' ? 1000 : 3000;
    const distanceMultiplier = distance * 50;
    const loadersFee = hasLoaders ? 2000 : 0;
    const approximatePrice = basePrice + distanceMultiplier + loadersFee;

    // Get userId if user is authenticated
    const authReq = req as AuthRequest;
    const userId = authReq.user?.id;

    // Используем более простой подход без строгой типизации
    const applicationData: any = {
      clientName,
      clientEmail,
      clientPhone,
      vehicleType,
      distance,
      hasLoaders,
      approximatePrice,
      description,
      status: 'pending',
    };

    if (userId) {
      applicationData.userId = userId;
    }

    const application = await Application.create(applicationData);

    res.status(201).json(application);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

export const getApplications = async (req: Request, res: Response) => {
  try {
    const applications = await Application.findAll({
      include: [{ model: User, attributes: ['id', 'name', 'email'] }],
      order: [['createdAt', 'DESC']],
    });
    res.json(applications);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

export const getApplication = async (req: Request, res: Response) => {
  try {
    const application = await Application.findByPk(req.params.id, {
      include: [{ model: User, attributes: ['id', 'name', 'email'] }],
    });

    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    res.json(application);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

export const getUserApplications = async (req: AuthRequest, res: Response) => {
  try {
    const applications = await Application.findAll({
      where: { userId: req.user.id },
      order: [['createdAt', 'DESC']],
    });
    res.json(applications);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

export const updateApplicationStatus = async (req: Request, res: Response) => {
  const { status } = req.body;

  if (!['pending', 'processing', 'confirmed', 'completed', 'cancelled'].includes(status)) {
    return res.status(400).json({ message: 'Invalid status' });
  }

  try {
    const application = await Application.findByPk(req.params.id);
    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    await application.update({ status });
    await application.save();

    res.json(application);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};