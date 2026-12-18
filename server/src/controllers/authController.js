import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { HttpError } from '../middleware/errorHandler.js';

const signToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '7d' });

const send = (res, status, user) =>
  res.status(status).json({
    token: signToken(user._id),
    user: { id: user._id, name: user.name, email: user.email },
  });

export async function register(req, res) {
  const { name, email, password } = req.body || {};
  const user = await User.create({ name, email, password });
  send(res, 201, user);
}

export async function login(req, res) {
  const { email, password } = req.body || {};
  if (!email || !password) throw new HttpError(400, 'Email and password are required');

  const user = await User.findOne({ email: String(email).toLowerCase().trim() }).select('+password');
  if (!user || !(await user.matchPassword(String(password)))) {
    throw new HttpError(401, 'Invalid email or password');
  }
  send(res, 200, user);
}

export const me = (req, res) =>
  res.json({ user: { id: req.user._id, name: req.user.name, email: req.user.email } });