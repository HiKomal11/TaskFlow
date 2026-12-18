import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { HttpError } from './errorHandler.js';

export async function protect(req, res, next) {
  try {
    const header = req.headers.authorization || '';
    const token = header.startsWith('Bearer ') ? header.slice(7) : null;
    if (!token) throw new HttpError(401, 'Not authorised, no token');

    let payload;
    try {
      payload = jwt.verify(token, process.env.JWT_SECRET);
    } catch {
      throw new HttpError(401, 'Not authorised, invalid or expired token');
    }

    const user = await User.findById(payload.id);
    if (!user) throw new HttpError(401, 'User no longer exists');
    req.user = user;
    next();
  } catch (err) {
    next(err);
  }
}