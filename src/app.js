const express = require('express');
const productsRoutes = require('./routes/products.routes');
const authRoutes = require('./routes/auth.routes');
const usersRoutes = require('./routes/users.routes');

const app = express();
app.use(express.json());

app.use('/auth', authRoutes);
app.use('/products', productsRoutes);
app.use('/users', usersRoutes);

module.exports = app;