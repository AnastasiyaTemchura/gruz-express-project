import { Router } from 'express';
import { getUsers, updateUserRole } from '../controllers/user.controller';
import { auth, role } from '../middleware/auth.middleware';

const router = Router();

router.get('/', auth, role('admin'), getUsers);
router.put('/:id/role', auth, role('admin'), updateUserRole);

export default router;