# VidREAL 🚀

> 🌐 **Live:** [https://vidreal.onrender.com](https://vidreal.onrender.com) · 📦 **Repo:** [github.com/igmeet/vidreal](https://github.com/igmeet/vidreal)

A full-stack **language-exchange** app — chat, video calls, friend requests and onboarding, built with the MERN stack + [Stream](https://getstream.io) for real-time chat & calls.

> React (Vite) · Express · MongoDB Atlas · Stream Chat/Video · TanStack Query · Tailwind + daisyUI

---

## ✨ Features

- 🔐 JWT auth (signup / login / logout) with httpOnly cookies
- 🧭 4-step onboarding (languages, location, avatar generator)
- 👤 **Profile page** — edit name, bio, languages, location, regenerate avatar (syncs to Stream)
- 🤝 Friend requests — send / accept / notifications
- 💬 1:1 chat powered by Stream (real-time, online presence)
- 📹 In-chat **video calls** (Stream video)
- 🎨 32 daisyUI themes with persistent theme selector
- 🛡️ Production hardening — helmet security headers, rate-limited auth, 404 page, field-whitelisted updates

---

## 🧰 Local setup

**Prerequisites:** Node.js 18+, a MongoDB Atlas account (free), a Stream account (free).

```bash
# 1. install dependencies (root script installs both apps)
npm run build

# 2. environment variables
cp backend/.env.example backend/.env      # fill in your values
cp frontend/.env.example frontend/.env    # fill in your Stream API key

# 3. run both (dev)
npm run dev --prefix backend    # terminal 1 → http://localhost:5001
npm run dev --prefix frontend   # terminal 2 → http://localhost:5173
```

### Environment variables

| File | Key | Where to get it |
|---|---|---|
| `backend/.env` | `MONGO_URI` | MongoDB Atlas → Connect → Drivers |
| `backend/.env` | `JWT_SECRET_KEY` | `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"` |
| `backend/.env` | `STREAM_API_KEY` / `STREAM_API_SECRET` | [dashboard.getstream.io](https://dashboard.stream.io) → your app |
| `backend/.env` | `CLIENT_URL` | frontend origin (defaults to `http://localhost:5173`) |
| `frontend/.env` | `VITE_STREAM_API_KEY` | same Stream API key (public) |

---

## ☁️ Deploy (free — Render.com)

The repo is already Render-ready:

1. Push this repo to **GitHub**
2. [render.com](https://render.com) → **New → Web Service** → connect the repo
3. Settings:
   - **Build Command:** `npm run build` *(root script installs backend + frontend and builds the UI)*
   - **Start Command:** `npm start` *(root script starts the backend, which also serves `frontend/dist`)*
   - **Instance Type:** Free
4. **Environment** (Render dashboard → Environment):
   - `NODE_ENV` = `production`
   - `MONGO_URI`, `JWT_SECRET_KEY`, `STREAM_API_KEY`, `STREAM_API_SECRET` (from your `.env`)
   - `CLIENT_URL` = `https://<your-app>.onrender.com` (optional, same-origin)
5. Deploy 🎉 — Atlas free tier + Stream free plan + Render free instance = **₹0**

> **Note:** the free Render instance sleeps after ~15 min idle; first request after sleep takes ~30–50 s.

---

## 📁 Project structure

```
├── backend/
│   ├── src/
│   │   ├── controllers/    # auth, user, chat logic
│   │   ├── middleware/     # JWT protectRoute
│   │   ├── models/         # mongoose schemas
│   │   ├── routes/         # /api/auth /api/users /api/chat
│   │   ├── lib/            # db, stream, jwt helpers
│   │   └── server.js       # express entry (helmet, rate limits, static serving)
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── pages/          # Home, Chat, Call, Friends, Profile, Notifications, Onboarding, 404
│   │   ├── components/     # Sidebar, Navbar, FriendCard, ...
│   │   ├── hooks/          # useAuthUser, useLogin, useSignUp, useLogout
│   │   └── lib/            # axios instance + API functions
│   └── .env.example
└── package.json            # root scripts: build / start / dev
```

## 🧪 Test accounts (local dev)

- `vidreal.test@example.com` / `test123456` (Meet Test)
- second account exists as `User One` — both are friends, so chat + calls can be tested immediately
