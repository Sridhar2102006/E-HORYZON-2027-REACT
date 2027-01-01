# Deployment Guide

## Prerequisites

- **Node.js** 20+ (tested on Node v26.13.1 / npm 11.20.0)

## Local Development

```bash
npm ci
npm run dev
```

## Production Build

```bash
npm run build
```

This outputs optimized, code-split static files into `dist/`.

## SPA Routing Fallback Configuration

Because this app uses `BrowserRouter` with clean URLs (`/fabex/mech-arena`, `/schedule`, `/flagship/pitch-for-tomorrow`), your hosting provider **must** rewrite unknown paths to `/index.html`:

- **Netlify / Cloudflare Pages:** `public/_redirects` is already included (`/* /index.html 200`).
- **Vercel:** Add a `vercel.json` at the project root:
  ```json
  {
    "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
  }
  ```
- **Nginx:**
  ```nginx
  location / {
    try_files $uri $uri/ /index.html;
  }
  ```
- **Apache (`.htaccess`):**
  ```apache
  RewriteEngine On
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule ^ /index.html [L]
  ```

## Environment Variables

Do **not** commit `.env` files containing secrets. Only public `VITE_*` variables (such as `VITE_API_BASE_URL`) should be configured in your host's environment settings.
