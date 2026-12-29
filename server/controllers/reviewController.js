import Product from '../models/Product.js';
import Review from '../models/Review.js';
import { fail, send } from '../utils/http.js';

export const list = async (req, res) =>
  send(res, await Review.find({ product: req.params.id }).populate('user', 'name').sort('-createdAt'));

export async function create(req, res) {
  const product = await Product.findById(req.params.id);
  if (!product) throw fail(404, 'Product not found');
  const { rating, comment } = req.body;
  const review = await Review.create({ user: req.user._id, product: product._id, rating, comment });
  const [stats] = await Review.aggregate([
    { $match: { product: product._id } },
    { $group: { _id: null, rating: { $avg: '$rating' }, count: { $sum: 1 } } },
  ]);
  await Product.updateOne({ _id: product._id }, { rating: stats.rating, numReviews: stats.count });
  send(res, review, 201);
}
