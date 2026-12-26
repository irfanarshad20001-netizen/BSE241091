# Imagify — AI Image Generator

Imagify is a full-stack text-to-image app inspired by the linked tutorial. It includes a responsive React experience, account registration and login, five starter credits, Clipdrop image generation, credit bundles, and Razorpay checkout.

## Run locally

Requirements: Node.js 20 or newer and MongoDB (local or Atlas).

1. Install the two apps:

   ```sh
   cd server && npm install
   cd ../client && npm install
   ```

2. Configure the backend:

   ```sh
   cd server
   cp .env.example .env
   ```

   Set `MONGODB_URI` and a random `JWT_SECRET` of at least 32 characters. To enable image generation, add a Clipdrop API key. To enable credit purchases, set the Razorpay key ID and secret in test mode first.

3. Configure the frontend:

   ```sh
   cd client
   cp .env.example .env
   ```

4. Start the API and frontend in separate terminals:

   ```sh
   cd server && npm run dev
   ```

   ```sh
   cd client && npm run dev
   ```

The client runs at `http://localhost:5173`; the API health check is `http://localhost:4000/api/health`. External image generation and payment features require their respective provider credentials; the app reports when either integration is not configured.

## Project layout

- `client/` — Vite, React, page routing, image prompt UI, pricing and checkout.
- `server/` — Express API, MongoDB models, authentication, credit management, Clipdrop and Razorpay integrations.
- `submission.docx` — course submission details.

## Security notes

Never commit `.env` files or real API credentials. Payment credits are granted only after the backend validates Razorpay's HMAC signature. Image credits are reserved atomically and refunded if image generation fails.

## Repository

https://github.com/irfanarshad20001-netizen/BSE241091