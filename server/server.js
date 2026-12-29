import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import connectDB from './config/db.js';
import routes from './routes/index.js';
import { notFound, errorHandler } from './middleware/error.js';

if (!process.env.MONGO_URI || !process.env.JWT_SECRET) throw new Error('Set MONGO_URI and JWT_SECRET in .env');

const app = express();
app.use(cors({ origin: process.env.CLIENT_URL }));
app.use(express.json());
app.use((req, res, next) => { req.body ??= {}; next(); });
app.use('/api', routes);
app.use(notFound);
app.use(errorHandler);

await connectDB();
const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`API running on port ${port}`));
