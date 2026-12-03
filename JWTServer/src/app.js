const express = require('express');
const cors = require('cors');

const productRoute = require('./routers/product.router');
const userRoute = require('./routers/user.router');

const app = express();

app.use(express.json());

// The Angular app (localhost:4200) and this API (localhost:4300) are different origins.
// CORS lets the browser read our responses and send the Authorization header.
app.use(cors());

app.use('/api/products', productRoute);
app.use('/api/auth', userRoute);

// anything else is a 404
app.use((req, res) => {
    res.status(404).json(['Not found']);
});

module.exports = app;
