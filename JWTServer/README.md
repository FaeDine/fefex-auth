# JWTServer

Express API for the Angular `JWTClient`. Products and users are kept in `data/*.json`, so there is no database to install.

```bash
npm install
npm run dev      # http://localhost:4300 (restarts when you edit a file)
npm run reset    # put the 5 starting products back and delete all users
```

| Method | URL | Token needed? |
|---|---|---|
| POST | `/api/auth/signup` | no |
| POST | `/api/auth/login` | no, returns `{ token, expiresIn, username }` |
| GET | `/api/products`, `/api/products/:id` | no |
| POST / PATCH / DELETE | `/api/products`, `/api/products/:id` | **yes** once the routes are protected (`auth-code-goes-here` in `src/routers/product.router.js`) |

Every error is a JSON array of message strings. A missing, bad or expired token gives `403 ["Authentication failed"]`; a wrong login gives `401`.

Try it without Angular first: open `auth-api.testing.http` and `product-api-testing.http` in VS Code (REST Client extension).

Environment variables (all optional): `PORT` (4300), `PAUSE_MS` (1000, fake delay per request), `TOKEN_SECONDS` (3600, token lifetime), `JWT_KEY` (the signing secret, default `ITSD`).
