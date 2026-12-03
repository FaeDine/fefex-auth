const bcrypt = require('bcrypt');
const store = require('../common/store');

const clean = (u) => ({
    username: (u.username ?? '').toString().trim(),
    password: (u.password ?? '').toString()
});

/**
 * Returns an array of messages (empty when the new user is valid).
 */
const validate = (data) => {
    const { username, password } = clean(data);
    const errs = [];

    if (!username) errs.push('Username is required');
    else if (username.length < 3) errs.push('Username minimum length is 3');
    else if (store.load('users').some(u => u.username.toLowerCase() === username.toLowerCase()))
        errs.push('Username is not available');

    if (!password) errs.push('Password is required');
    else if (password.length < 6) errs.push('Password minimum length is 6');

    return errs;
};

const findByUsername = (username) => {
    const wanted = (username ?? '').toString().trim().toLowerCase();
    return store.load('users').find(u => u.username.toLowerCase() === wanted);
};

// Only the bcrypt hash is stored, never the password itself
const create = async (data) => {
    const { username, password } = clean(data);
    const users = store.load('users');
    const user = { id: store.nextId(users), username, password: await bcrypt.hash(password, 10) };
    users.push(user);
    store.save('users', users);
    return user;
};

module.exports = { validate, findByUsername, create };
