import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { fail } from '../utils/http.js';

export async function protect(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];
  try {
    const { id } = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(id);
  } catch { throw fail(401, 'Please log in'); }
  if (!req.user) throw fail(401, 'Please log in');
  next();
}
export function admin(req, res, next) {
  if (req.user.role !== 'admin') throw fail(403, 'Admins only');
  next();
}
