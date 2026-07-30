# AGENTS.md

## Cursor Cloud specific instructions

This repo is a single, purely client-side **React "hello world"** demo built with an old toolchain (React 15, Webpack 1, Babel 6). There is no backend, database, or API.

### Running the app (the only service)
- Start the dev server with `npm start`, which runs `webpack-dev-server --hot`.
- It serves on **port 7777** (`http://localhost:7777`), configured in `webpack.config.js`. Success = the page renders `simon, helloworld!!!`.
- Despite the ancient dependencies, the app builds and runs fine on the environment's default Node.js (v22) — no `--openssl-legacy-provider` or legacy Node version is required.
- The webpack bundle (`index.js`) is built in-memory by the dev server; nothing is written to disk during `npm start`.

### Lint / Test / Build
- **Lint:** not configured (no ESLint/Prettier).
- **Test:** not configured. `npm test` is a placeholder that intentionally exits 1 (`echo "Error: no test specified" && exit 1`); a non-zero exit here is expected, not a real failure.
- **Build:** no dedicated `build` script. Development builds happen in-memory via `npm start`.

### Dependencies
- There is **no lockfile**, so `npm install` resolves the `^` version ranges each time. `npm ci` will not work.
