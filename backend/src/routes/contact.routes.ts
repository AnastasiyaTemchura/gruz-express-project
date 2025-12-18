import { Router } from 'express';
import { body } from 'express-validator';
import { getContacts, updateContacts } from '../controllers/contact.controller';
import { auth, role } from '../middleware/auth.middleware';

const router = Router();

router.get('/', getContacts);
router.put(
  '/',
  auth,
  role('manager', 'admin'),
  [
    body('email').isEmail().withMessage('Valid email is required'),
    body('phone').not().isEmpty().withMessage('Phone is required'),
    body('address').not().isEmpty().withMessage('Address is required'),
    body('workHours').not().isEmpty().withMessage('Work hours are required'),
  ],
  updateContacts
);

export default router;