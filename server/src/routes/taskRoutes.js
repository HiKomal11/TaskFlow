import { protect } from '../middleware/auth.js';
import { Router } from 'express';
import {
  getTasks,
  getStats,
  getTask,
  createTask,
  updateTask,
  deleteTask,
} from '../controllers/taskController.js';

const router = Router();
router.use(protect);

// Wrap async handlers so rejected promises reach the error middleware (Express 4).
const wrap = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

router.get('/', wrap(getTasks));
router.get('/stats', wrap(getStats)); // must stay above '/:id'
router.post('/', wrap(createTask));
router.get('/:id', wrap(getTask));
router.put('/:id', wrap(updateTask));
router.patch('/:id', wrap(updateTask));
router.delete('/:id', wrap(deleteTask));

export default router;
