import { Router } from 'express';
import { body } from 'express-validator';
import {
  createApplication,
  getApplications,
  getApplication,
  updateApplicationStatus,
  getUserApplications,
} from '../controllers/application.controller';
import { auth, role } from '../middleware/auth.middleware';

const router = Router();

router.post(
  '/',
  [
    body('clientName').not().isEmpty().withMessage('Name is required'),
    body('clientEmail').isEmail().withMessage('Valid email is required'),
    body('clientPhone').not().isEmpty().withMessage('Phone is required'),
    body('vehicleType').isIn(['gazelle', 'truck']).withMessage('Invalid vehicle type'),
    body('distance').isFloat({ min: 0 }).withMessage('Distance must be a positive number'),
    body('hasLoaders').isBoolean().withMessage('hasLoaders must be boolean'),
  ],
  createApplication
);

router.get('/', auth, role('manager', 'admin'), getApplications);
router.get('/my', auth, getUserApplications);
router.get('/:id', auth, getApplication);
router.put('/:id/status', auth, role('manager', 'admin'), updateApplicationStatus);

export default router;