import { Router } from 'express';
import { body } from 'express-validator';
import {
  getServices,
  createService,
  updateService,
  deleteService,
} from '../controllers/service.controller';
import { auth, role } from '../middleware/auth.middleware';

const router = Router();

router.get('/', getServices);
router.post(
  '/',
  auth,
  role('manager', 'admin'),
  [
    body('title').not().isEmpty().withMessage('Title is required'),
    body('description').not().isEmpty().withMessage('Description is required'),
    body('price').isFloat({ min: 0 }).withMessage('Price must be a positive number'),
    body('category').not().isEmpty().withMessage('Category is required'),
  ],
  createService
);
router.put('/:id', auth, role('manager', 'admin'), updateService);
router.delete('/:id', auth, role('admin'), deleteService);

export default router;