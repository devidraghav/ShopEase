import 'dotenv/config';
import mongoose from 'mongoose';
import connectDB from '../config/db.js';
import User from '../models/User.js';

await connectDB();
const user = await User.findOneAndUpdate({ email: process.argv[2]?.toLowerCase() || '' }, { role: 'admin' });
console.log(user ? 'User is now an admin' : 'No user with that email. Register first.');
await mongoose.disconnect();
