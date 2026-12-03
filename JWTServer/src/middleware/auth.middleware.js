const jwt = require('jsonwebtoken');
const { JWT_SECRET } = require('../auth/config');

module.exports = (req, res, next) => {
    try {
        // The client sends:  Authorization: Bearer <token>
        // "Bearer" says which scheme is in use, so we split it off and keep the token.
        const token = req.headers.authorization.split(' ')[1];

        // verify() throws if the signature is wrong or the token has expired
        jwt.verify(token, JWT_SECRET);

        next();
    } catch (error) {
        return res.status(403).json(['Authentication failed']);
    }
};
