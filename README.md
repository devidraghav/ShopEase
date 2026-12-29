# ShopEase
A MERN e-commerce store. **Status:** backend written; React frontend (`client/`) not built yet.

## Stack and features
Node, Express 5, MongoDB, Mongoose, JWT, bcrypt. Auth, product search/filter/sort, reviews, saved carts, COD orders, admin APIs.

## Structure (how a request flows)
`server.js` → `routes/` (URL map) → `middleware/` (login and role checks) → `controllers/` (logic) → `models/` (data shape).
`config/` connects the database; `utils/` holds helpers.

## Run
Needs Node 20+ and MongoDB (local or Atlas).

    cd server
    npm install
    cp .env.example .env     # then edit the values
    npm run dev

Register a user, then make it an admin: `npm run make-admin -- you@example.com`

## Environment variables
`PORT`, `MONGO_URI`, `JWT_SECRET` (long and random), `CLIENT_URL` (frontend address, for CORS).

## API (prefix `/api`)
Send `Authorization: Bearer <token>` on protected routes. Replies are `{success, data}` or `{success, message}`.

| Area | Endpoints |
|---|---|
| Auth | POST `/auth/register`, `/auth/login`; GET `/auth/profile` |
| Products | GET `/products?search&category&min&max&sort=price_asc&featured=true&page&limit`, `/products/categories`, `/products/:id` |
| Admin products | POST `/products`; PUT, DELETE `/products/:id` |
| Reviews | GET, POST `/products/:id/reviews` |
| Cart | GET `/cart`; PUT `/cart/:productId` `{quantity}`; DELETE `/cart/:productId` |
| Orders | POST `/orders` `{customer:{name,email,phone,address}}`; GET `/orders/mine`, `/orders/:id` |
| Admin | GET `/admin/stats`, `/admin/users`, `/admin/orders`; PATCH `/admin/orders/:id` `{status}` |
