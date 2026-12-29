import Order from '../models/Order.js';
import Product from '../models/Product.js';
import User from '../models/User.js';
import { send } from '../utils/http.js';

export async function stats(req, res) {
  const [users, products, orders, revenue] = await Promise.all([
    User.countDocuments(), Product.countDocuments(), Order.countDocuments(),
    // COD money is collected on delivery, so only delivered orders count
    Order.aggregate([{ $match: { status: 'Delivered' } }, { $group: { _id: null, sum: { $sum: '$total' } } }]),
  ]);
  send(res, { users, products, orders, revenue: revenue[0]?.sum || 0 });
}
export const users = async (req, res) => send(res, await User.find().sort('-createdAt'));
export const orders = async (req, res) =>
  send(res, await Order.find().populate('user', 'name email').sort('-createdAt'));
