// Slows every request down a little so the Angular loading spinners are visible in class.
// PAUSE_MS=0 npm run dev  turns it off.
const PAUSE_MS = process.env.PAUSE_MS === undefined ? 1000 : Number(process.env.PAUSE_MS);

module.exports = (req, res, next) => {
    setTimeout(next, PAUSE_MS);
};
