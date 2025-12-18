import { Router } from 'express';
import { body } from 'express-validator';
import {
  getPortfolioItems,
  createPortfolioItem,
  updatePortfolioItem,
  deletePortfolioItem,
} from '../controllers/portfolio.controller';
import { auth, role } from '../middleware/auth.middleware';

const router = Router();

router.get('/', getPortfolioItems);
router.post(
  '/',
  auth,
  role('manager', 'admin'),
  [
    body('title').not().isEmpty().withMessage('Title is required'),
    body('description').not().isEmpty().withMessage('Description is required'),
    body('imageUrl').not().isEmpty().withMessage('Image URL is required'),
    body('clientName').not().isEmpty().withMessage('Client name is required'),
    body('serviceType').not().isEmpty().withMessage('Service type is required'),
    body('completedAt').isISO8601().withMessage('Valid date is required'),
    body('rating').isInt({ min: 1, max: 5 }).withMessage('Rating must be between 1 and 5'),
  ],
  createPortfolioItem
);
router.put('/:id', auth, role('manager', 'admin'), updatePortfolioItem);
router.delete('/:id', auth, role('admin'), deletePortfolioItem);

export default router;