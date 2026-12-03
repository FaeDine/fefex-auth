// Every error response is a JSON array of message strings, e.g. ["Product name is required"].
// The Angular client reads them from err.error.
const errHandler = (res, messages, code) => {
    const list = Array.isArray(messages) ? messages : [messages];
    res.status(code || 500).json(list);
};

module.exports = errHandler;
