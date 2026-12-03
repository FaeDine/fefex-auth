const store = require('../common/store');

const FIELDS = ['name', 'shortDescription', 'longDescription', 'price', 'salePrice', 'onSale', 'qty'];

/**
 * Same rules as the original Mongoose schema.
 * Returns an array of messages (empty when the product is valid).
 */
const validate = (p) => {
    const errs = [];
    const name = (p.name ?? '').toString().trim();
    const shortD = (p.shortDescription ?? '').toString().trim();
    const longD = (p.longDescription ?? '').toString().trim();

    if (!name) errs.push('Product name is required');
    else if (name.length < 3) errs.push('Product name minimum length is 3');
    else if (name.length > 50) errs.push('Product name maximum length is 50');

    if (!shortD) errs.push('Product short description is required');
    else if (shortD.length < 5) errs.push('Product short description minimum length is 5');
    else if (shortD.length > 255) errs.push('Product short description maximum length is 255');

    if (!longD) errs.push('Product long description is required');
    else if (longD.length < 5) errs.push('Product long description minimum length is 5');
    else if (longD.length > 512) errs.push('Product long description maximum length is 512');

    if (p.price === undefined || p.price === null || p.price === '') errs.push('Product price is required');
    else if (!(Number(p.price) >= 0.01)) errs.push('Product price must be greater than zero');

    if (p.salePrice && Number(p.salePrice) > Number(p.price)) errs.push('Sale price cannot be greater than regular price');

    return errs;
};

const clean = (p) => ({
    name: (p.name ?? '').toString().trim(),
    shortDescription: (p.shortDescription ?? '').toString().trim(),
    longDescription: (p.longDescription ?? '').toString().trim(),
    price: Number(p.price),
    salePrice: Number(p.salePrice) || 0,
    onSale: !!p.onSale,
    qty: Number(p.qty) || 0
});

const findAll = () => store.load('products');
const findById = (id) => findAll().find(p => p.id === id);

const create = (data) => {
    const products = findAll();
    const product = { id: store.nextId(products), ...clean(data) };
    products.push(product);
    store.save('products', products);
    return product;
};

const update = (id, data) => {
    const products = findAll();
    const index = products.findIndex(p => p.id === id);
    if (index === -1) return undefined;
    products[index] = { id, ...clean({ ...products[index], ...data }) };
    store.save('products', products);
    return products[index];
};

const remove = (id) => {
    const products = findAll();
    const index = products.findIndex(p => p.id === id);
    if (index === -1) return false;
    products.splice(index, 1);
    store.save('products', products);
    return true;
};

module.exports = { FIELDS, validate, findAll, findById, create, update, remove };
