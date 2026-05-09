import express from 'express';
import { getTasks, createTask, updateTask, deleteTask } from '../controllers/taskController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/')
  .get(protect, getTasks)
  .post(protect, createTask); // Controller handles owner/admin authorization

router.route('/:id')
  .put(protect, updateTask) // Members can update status
  .delete(protect, admin, deleteTask);

export default router;
