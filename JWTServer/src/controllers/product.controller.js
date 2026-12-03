const errHandler = require('../common/error');
const Product = require('../models/product');

const getAllProducts = (req, res) => {
    res.status(200).json(Product.findAll());
};

const getProduct = (req, res) => {
    const product = Product.findById(req.params.id);

    if (!product) return errHandler(res, `Product ${req.params.id} not found`, 404);

    res.status(200).json(product);
};

const createProduct = (req, res) => {
    const errs = Product.validate(req.body);
    if (errs.length) return errHandler(res, errs, 400);

    res.status(200).json(Product.create(req.body));
};

const saveProduct = (req, res) => {
    const existing = Product.findById(req.params.id);
    if (!existing) return errHandler(res, 'Product does not exist', 404);

    // validate the product as it will look after the changes are applied
    const errs = Product.validate({ ...existing, ...req.body });
    if (errs.length) return errHandler(res, errs, 400);

    res.status(200).json(Product.update(req.params.id, req.body));
};

const deleteProduct = (req, res) => {
    if (!Product.remove(req.params.id)) return errHandler(res, 'Product does not exist', 404);

    res.status(200).json({ message: `Product ${req.params.id} has been deleted` });
};

module.exports = { getAllProducts, getProduct, createProduct, saveProduct, deleteProduct };
