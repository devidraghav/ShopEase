import Cart from '../models/Cart.js';
import Product from '../models/Product.js';
import { fail, send } from '../utils/http.js';

const getCart = (user) => Cart.findOneAndUpdate({ user }, {}, { upsert: true, returnDocument: 'after'  });

async function respond(res, user) {
  const cart = await (await getCart(user)).populate('items.product');
  const items = cart.items.filter((i) => i.product); // skip deleted products
  const subtotal = items.reduce((sum, i) => sum + i.product.finalPrice * i.quantity, 0);
  send(res, { items, subtotal, total: subtotal }); // COD: no extra fees
}
export const get = (req, res) => respond(res, req.user._id);

// Sets the exact quantity, so it covers add, increase and decrease
export async function setItem(req, res) {
  const quantity = Number(req.body.quantity);
  const product = await Product.findById(req.params.productId);
  if (!product) throw fail(404, 'Product not found');
  if (!Number.isInteger(quantity) || quantity < 1) throw fail(400, 'Quantity must be 1 or more');
  if (quantity > product.stock) throw fail(400, `Only ${product.stock} in stock`);
  const cart = await getCart(req.user._id);
  const item = cart.items.find((i) => i.product.equals(product._id));
  if (item) item.quantity = quantity;
  else cart.items.push({ product: product._id, quantity });
  await cart.save();
  await respond(res, req.user._id);
}
export async function removeItem(req, res) {
  await Cart.updateOne({ user: req.user._id }, { $pull: { items: { product: req.params.productId } } });
  await respond(res, req.user._id);
}
