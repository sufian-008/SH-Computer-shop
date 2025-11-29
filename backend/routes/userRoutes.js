import express from 'express';
import {
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
  makeAdmin,
  removeAdmin,
  getUserStats,
} from '../controllers/userController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', protect, admin, getAllUsers);
router.get('/stats/analytics', protect, admin, getUserStats);

router.route('/:id')
  .get(protect, admin, getUserById)
  .put(protect, admin, updateUser)
  .delete(protect, admin, deleteUser);

router.put('/:id/make-admin', protect, admin, makeAdmin);
router.put('/:id/remove-admin', protect, admin, removeAdmin);

export default router;