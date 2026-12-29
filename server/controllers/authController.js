import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { fail, send } from '../utils/http.js';

const session = (user) => ({
  token: jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' }),
  user: { id: user._id, name: user.name, email: user.email, role: user.role },
});

export async function register(req, res) {
  const { name, email, password } = req.body;
  if (typeof password !== 'string' || password.length < 8) throw fail(400, 'Password needs at least 8 characters');
  const user = await User.create({ name, email, password: await bcrypt.hash(password, 12) });
  send(res, session(user), 201);
}
export async function login(req, res) {
  const user = await User.findOne({ email: String(req.body.email).toLowerCase() }).select('+password');
  if (!user || !(await bcrypt.compare(String(req.body.password), user.password)))
    throw fail(401, 'Wrong email or password');
  send(res, session(user));
}
// Logout happens in the client, by deleting the token
export const profile = (req, res) => send(res, req.user);
