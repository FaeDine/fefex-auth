// The secret the server signs tokens with. Whoever knows it can make tokens the server will accept,
// so a real app keeps it in an environment variable and never in git.
// 'ITSD' is fine for a classroom demo only.
const JWT_SECRET = process.env.JWT_KEY || 'ITSD';

// How long a token is good for, in seconds (default 1 hour).
// TOKEN_SECONDS=20 npm run dev  makes expiry easy to demo.
const TOKEN_SECONDS = Number(process.env.TOKEN_SECONDS) || 3600;

module.exports = { JWT_SECRET, TOKEN_SECONDS };
