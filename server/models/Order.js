import mongoose from 'mongoose';
const { ObjectId } = mongoose.Schema.Types;
const text = { type: String, required: true, trim: true };
const STATUSES = ['Pending', 'Confirmed', 'Shipped', 'Delivered', 'Cancelled'];
const schema = new mongoose.Schema({
  user: { type: ObjectId, ref: 'User', required: true },
  items: [{ product: { type: ObjectId, ref: 'Product' }, name: String, price: Number, quantity: Number }],
  customer: {
    name: text, address: text,
    email: { ...text, match: /^\S+@\S+\.\S+$/ },
    phone: { ...text, match: /^\+?[\d\s-]{7,15}$/ },
  },
  total: { type: Number, required: true },
  paymentMethod: { type: String, enum: ['COD'], default: 'COD' },
  status: { type: String, enum: STATUSES, default: 'Pending' },
}, { timestamps: true });
export default mongoose.model('Order', schema);
