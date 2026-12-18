import mongoose from 'mongoose';
import Task, { STATUSES, PRIORITIES } from '../models/Task.js';
import { HttpError } from '../middleware/errorHandler.js';

const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const ALLOWED_FIELDS = ['title', 'description', 'status', 'priority', 'dueDate'];
const pick = (body) =>
  Object.fromEntries(Object.entries(body || {}).filter(([k]) => ALLOWED_FIELDS.includes(k)));

function assertValidId(id) {
  if (!mongoose.isValidObjectId(id)) throw new HttpError(400, `Invalid task id: ${id}`);
}

// GET /api/tasks?status=&priority=&search=
export async function getTasks(req, res) {
  const { status, priority, search } = req.query;
  const filter = { user: req.user._id };

  if (status) {
    if (!STATUSES.includes(status)) throw new HttpError(400, `Invalid status filter: ${status}`);
    filter.status = status;
  }
  if (priority) {
    if (!PRIORITIES.includes(priority)) throw new HttpError(400, `Invalid priority filter: ${priority}`);
    filter.priority = priority;
  }
  if (search && search.trim()) {
    filter.title = { $regex: escapeRegex(search.trim()), $options: 'i' };
  }

  const tasks = await Task.find(filter).sort({ createdAt: -1 });
  res.json(tasks);
}

// GET /api/tasks/stats
export async function getStats(req, res) {
  const rows = await Task.aggregate([
    { $match: { user: req.user._id } },
    { $group: { _id: '$status', count: { $sum: 1 } } },
  ]);
  const stats = { total: 0, Pending: 0, 'In Progress': 0, Completed: 0 };
  for (const r of rows) {
    stats[r._id] = r.count;
    stats.total += r.count;
  }
  res.json(stats);
}

// GET /api/tasks/:id
export async function getTask(req, res) {
  assertValidId(req.params.id);
  const task = await Task.findOne({ _id: req.params.id, user: req.user._id });
  if (!task) throw new HttpError(404, 'Task not found');
  res.json(task);
}

// POST /api/tasks
export async function createTask(req, res) {
  const task = await Task.create({ ...pick(req.body), user: req.user._id });
  res.status(201).json(task);
}

// PUT /api/tasks/:id
export async function updateTask(req, res) {
  assertValidId(req.params.id);
  const update = pick(req.body);
  if (Object.keys(update).length === 0) throw new HttpError(400, 'No valid fields to update');
  const task = await Task.findOneAndUpdate({ _id: req.params.id, user: req.user._id }, update, {
    new: true,
    runValidators: true,
  });
  if (!task) throw new HttpError(404, 'Task not found');
  res.json(task);
}

// DELETE /api/tasks/:id
export async function deleteTask(req, res) {
  assertValidId(req.params.id);
  const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.user._id });
  if (!task) throw new HttpError(404, 'Task not found');
  res.json({ message: 'Task deleted', id: task._id });
}