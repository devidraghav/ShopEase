import Product from '../models/Product.js';
import Review from '../models/Review.js';
import { fail, send } from '../utils/http.js';

const FIELDS = ['name', 'description', 'price', 'discountPrice', 'images', 'category', 'stock', 'featured'];
const pick = (body) => Object.fromEntries(FIELDS.filter((f) => f in body).map((f) => [f, body[f]]));
const find = async (id) => {
  const product = await Product.findById(id);
  if (!product) throw fail(404, 'Product not found');
  return product;
};

export async function list(req, res) {
  const { search, category, min, max, sort, featured } = req.query;
  const filter = {};
  if (search) filter.name = { $regex: String(search).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), $options: 'i' };
  if (category) filter.category = String(category);
  if (featured === 'true') filter.featured = true;
  if (min || max) filter.finalPrice = { ...(min && { $gte: Number(min) }), ...(max && { $lte: Number(max) }) };
  const order = { price_asc: { finalPrice: 1 }, price_desc: { finalPrice: -1 } }[sort] || { createdAt: -1 };
  const limit = Math.min(Math.max(parseInt(req.query.limit) || 12, 1), 50);
  const page = Math.max(parseInt(req.query.page) || 1, 1);
  const [products, total] = await Promise.all([
    Product.find(filter).sort(order).skip((page - 1) * limit).limit(limit),
    Product.countDocuments(filter),
  ]);
  send(res, { products, total, page, pages: Math.ceil(total / limit) });
}
export const categories = async (req, res) => send(res, await Product.distinct('category'));
export const getOne = async (req, res) => send(res, await find(req.params.id));
export const create = async (req, res) => send(res, await Product.create(pick(req.body)), 201);
export async function update(req, res) {
  const product = await find(req.params.id);
  product.set(pick(req.body));
  send(res, await product.save());
}
export async function remove(req, res) {
  const product = await find(req.params.id);
  await Promise.all([product.deleteOne(), Review.deleteMany({ product: product._id })]);
  send(res, null);
}
