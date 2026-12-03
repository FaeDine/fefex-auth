const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const errHandler = require('../common/error');
const User = require('../models/user');
const { JWT_SECRET, TOKEN_SECONDS } = require('../auth/config');

const createUser = async (req, res) => {
    try {
        const errs = User.validate(req.body);
        if (errs.length) return errHandler(res, errs, 400);

        await User.create(req.body);
        res.status(200).json({ message: 'User created' });
    } catch (err) {
        errHandler(res, err.message);
    }
};

const loginUser = async (req, res) => {
    try {
        const { username, password } = req.body;

        const user = User.findByUsername(username);
        const isAuthenticated = user && await bcrypt.compare((password ?? '').toString(), user.password);

        // Same answer for "no such user" and "wrong password" so an attacker can't tell which one it was
        if (!isAuthenticated) return errHandler(res, 'Invalid username or password', 401);

        // The payload is only signed, not encrypted: anyone can read it. Never put secrets in it.
        const token = jwt.sign({ username: user.username, id: user.id }, JWT_SECRET, {
            expiresIn: TOKEN_SECONDS
        });

        res.status(200).json({ token, expiresIn: TOKEN_SECONDS, username: user.username });
    } catch (err) {
        errHandler(res, err.message);
    }
};

module.exports = { createUser, loginUser };
