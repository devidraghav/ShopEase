import 'dotenv/config';
import connectDB from '../config/db.js';
import User from '../models/User.js';
import bcrypt from 'bcryptjs';

await connectDB();

const email = 'devidraghav.cs@gmail.com';
const newPassword = 'ShopEase@2026';

const user = await User.findOne({ email });

if (!user) {
    console.log('User not found');
    process.exit(1);
}

user.password = await bcrypt.hash(newPassword, 10);
await user.save();

console.log('Password updated successfully');

process.exit(0);