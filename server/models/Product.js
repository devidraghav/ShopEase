import mongoose from 'mongoose';
const schema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  description: { type: String, required: true },
  price: { type: Number, required: true, min: 0 },
  discountPrice: {
    type: Number, min: 0,
    validate: { validator(v) { return v == null || v < this.price; }, message: 'Discount price must be below price' },
  },
  finalPrice: Number, // what the customer pays; used to filter and sort
  images: [String],
  category: { type: String, required: true, trim: true },
  stock: { type: Number, required: true, min: 0, validate: Number.isInteger },
  featured: { type: Boolean, default: false },
  rating: { type: Number, default: 0 },
  numReviews: { type: Number, default: 0 },
}, { timestamps: true });

schema.pre('save', function () { this.finalPrice = this.discountPrice ?? this.price; });
export default mongoose.model('Product', schema);
