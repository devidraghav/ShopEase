import { Router } from 'express';
import { protect, admin } from '../middleware/auth.js';
import * as auth from '../controllers/authController.js';
import * as products from '../controllers/productController.js';
import * as reviews from '../controllers/reviewController.js';
import * as cart from '../controllers/cartController.js';
import * as orders from '../controllers/orderController.js';
import * as dashboard from '../controllers/adminController.js';

const r = Router();
const staff = [protect, admin];

r.post('/auth/register', auth.register);
r.post('/auth/login', auth.login);
r.get('/auth/profile', protect, auth.profile);

r.get('/products', products.list);
r.get('/products/categories', products.categories); // must come before /:id
r.get('/products/:id', products.getOne);
r.post('/products', staff, products.create);
r.put('/products/:id', staff, products.update);
r.delete('/products/:id', staff, products.remove);
r.get('/products/:id/reviews', reviews.list);
r.post('/products/:id/reviews', protect, reviews.create);

r.get('/cart', protect, cart.get);
r.put('/cart/:productId', protect, cart.setItem);
r.delete('/cart/:productId', protect, cart.removeItem);

r.post('/orders', protect, orders.create);
r.get('/orders/mine', protect, orders.mine);
r.get('/orders/:id', protect, orders.getOne);

r.get('/admin/stats', staff, dashboard.stats);
r.get('/admin/users', staff, dashboard.users);
r.get('/admin/orders', staff, dashboard.orders);
r.patch('/admin/orders/:id', staff, orders.setStatus);
export default r;
