# OSERP

OSERP is an open-source ERP built with Rust and React. The repository is a
monorepo containing the API and web application.

## Stack

- **API:** Rust, Axum, Tokio
- **Web:** React, TypeScript, Vite

## Requirements

- Rust stable and Cargo
- Node.js 20+ and npm

## Run locally

Start the API in one terminal:

```sh
cargo run -p oserp-api
```

Start the web application in another terminal:

```sh
cd apps/web
npm install
npm run dev
```

The web development server proxies `/api` requests to `http://127.0.0.1:8000`.
The API health endpoint is available at `http://127.0.0.1:8000/api/health`.

## Checks

```sh
cargo fmt --all -- --check
cargo test --workspace
cd apps/web && npm run build
```

## Contributing

Issues and pull requests are welcome. Please keep changes focused and include
tests for new behavior.
