import mongoose from 'mongoose';
const { ObjectId } = mongoose.Schema.Types;
const schema = new mongoose.Schema({
  user: { type: ObjectId, ref: 'User', required: true, unique: true },
  items: [{
    _id: false,
    product: { type: ObjectId, ref: 'Product', required: true },
    quantity: { type: Number, required: true, min: 1 },
  }],
}, { timestamps: true });
export default mongoose.model('Cart', schema);
