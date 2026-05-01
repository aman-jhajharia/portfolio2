# Aman Jhajharia — Portfolio

Personal portfolio for Aman Jhajharia, Co-founder of Dophera Softwares and B.Tech CSE student at JK Lakshmipat University. Built with the "Precision Prism" glass/mesh aesthetic.

**Live:** https://portfolio2-two-inky.vercel.app/

## Stack

| Layer    | Tech                                      |
| -------- | ----------------------------------------- |
| Frontend | React 18, Vite, TailwindCSS 3             |
| Backend  | Node.js, Express, MongoDB (Mongoose)      |
| Deploy   | Vercel (client) + Railway/Render (server) |

## Local Setup

**Prerequisites:** Node.js 18+, a MongoDB URI in `.env` (already provided).

### 1. Install dependencies

```bash
# Frontend
cd client && npm install

# Backend
cd ../server && npm install
```

### 2. Run development servers

```bash
# Terminal 1 — backend (http://localhost:5000)
cd server && npm run dev

# Terminal 2 — frontend (http://localhost:5173, proxies /api to :5000)
cd client && npm run dev
```

### 3. Build for production

```bash
cd client && npm run build   # outputs to client/dist/
```

## API

| Method | Endpoint      | Description                     |
| ------ | ------------- | ------------------------------- |
| GET    | /api/health   | Health check → `{ status: "ok" }` |
| POST   | /api/contact  | Save contact form to MongoDB    |

POST `/api/contact` body:
```json
{
  "name": "string",
  "email": "string",
  "inquiryType": "Product Development | Cybersecurity Audit | Startup Collaboration | General Inquiry",
  "message": "string (min 10 chars)"
}
```
