# Blog Project

A React and Vite frontend for registering and logging in, viewing blog posts, and creating, editing, or deleting posts through the Blog API.

## Requirements

- Node.js
- npm
- Access to the Blog API backend

## Run locally

1. Install dependencies:

   ```sh
   npm install
   ```

2. Copy `.env.example` to `.env.local` and set the API URLs for your backend.
3. Start the development server:

   ```sh
   npm run dev
   ```

## Available commands

- `npm run dev` starts the Vite development server.
- `npm run build` creates a production build in `dist/`.
- `npm run preview` previews the production build locally.
- `npm run lint` runs Oxlint.

Vite exposes variables prefixed with `VITE_` to the browser. Keep secrets such as database credentials and private API keys out of these variables.
