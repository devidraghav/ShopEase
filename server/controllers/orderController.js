import Cart from '../models/Cart.js';
import Order from '../models/Order.js';
import Product from '../models/Product.js';
import { fail, send } from '../utils/http.js';

const restock = (items) =>
  Promise.all(items.map((i) => Product.updateOne({ _id: i.product }, { $inc: { stock: i.quantity } })));

export async function create(req, res) {
  // Emptying the cart first stops a double click from creating two orders
  const cart = await Cart.findOneAndUpdate({ user: req.user._id, 'items.0': { $exists: true } }, { items: [] });
  if (!cart) throw fail(400, 'Your cart is empty');
  const items = [];
  try {
    for (const { product: id, quantity } of cart.items) {
      // Atomic: succeeds only if enough stock remains
      const p = await Product.findOneAndUpdate({ _id: id, stock: { $gte: quantity } }, { $inc: { stock: -quantity } });
      if (!p) throw fail(409, 'An item is unavailable or low in stock. Please review your cart.');
      items.push({ product: p._id, name: p.name, price: p.finalPrice, quantity });
    }
    const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
    send(res, await Order.create({ user: req.user._id, items, total, customer: req.body.customer }), 201);
  } catch (err) {
    await restock(items);
    await Cart.updateOne({ _id: cart._id }, { items: cart.items });
    throw err;
  }
}
export const mine = async (req, res) => send(res, await Order.find({ user: req.user._id }).sort('-createdAt'));
export async function getOne(req, res) {
  const filter = { _id: req.params.id, ...(req.user.role !== 'admin' && { user: req.user._id }) };
  const order = await Order.findOne(filter);
  if (!order) throw fail(404, 'Order not found');
  send(res, order);
}
export async function setStatus(req, res) {
  const { status } = req.body;
  const order = await Order.findOneAndUpdate(
    { _id: req.params.id, status: { $nin: ['Delivered', 'Cancelled'] } },
    { status }, {  returnDocument: 'after' , runValidators: true });
  if (!order) throw fail(400, 'Order not found or already closed');
  if (status === 'Cancelled') await restock(order.items);
  send(res, order);
}
