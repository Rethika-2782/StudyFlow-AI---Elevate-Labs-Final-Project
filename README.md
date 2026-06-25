# StudyFlow AI — SaaS Landing Page + Signup Workflow

> "Organize Notes, Track Tasks, and Boost Productivity with AI"

A full-stack internship project: a SaaS-style marketing landing page plus a complete signup/login/email-verification workflow.

**🔗 Live Demo (Frontend):** https://rethika-2782.github.io/StudyFlow-AI---Elevate-Labs-Final-Project/

> **Note:** The live link above is the frontend only, hosted on GitHub Pages. For Sign Up / Log In to actually work on the live site, a backend (Node.js + Express + MongoDB) must also be deployed (e.g. on Render — see [Deployment Guide](#deployment-guide)), and `frontend/js/api.js` must point `API_BASE_URL` at that live backend instead of `http://localhost:5000`. See [Troubleshooting](#troubleshooting-backend-not-connecting) if signup/login isn't working.

## Tech Stack

| Layer      | Technology |
|------------|------------|
| Frontend   | HTML5, CSS3, Tailwind CSS (CDN) |
| Backend    | Node.js, Express.js |
| Database   | MongoDB Atlas (via Mongoose) |
| Email      | Nodemailer |
| Auth       | JWT + bcrypt |
| Deployment | Vercel (frontend) + Render (backend) |

## Folder Structure

```
studyflow-ai/
├── frontend/
│   ├── index.html          # Landing page
│   ├── signup.html         # Sign up form
│   ├── login.html          # Login form
│   ├── verify.html         # Email verification result page
│   ├── dashboard.html      # Thank-you / welcome dashboard
│   └── js/
│       └── api.js          # Shared fetch helpers + session storage
│
├── backend/
│   ├── config/
│   │   ├── db.js           # MongoDB connection
│   │   └── email.js        # Nodemailer transporter + email template
│   ├── controllers/
│   │   └── authController.js
│   ├── middleware/
│   │   ├── auth.js         # JWT route protection
│   │   └── validateInput.js
│   ├── models/
│   │   └── User.js
│   ├── routes/
│   │   └── authRoutes.js
│   ├── app.js               # Express app + middleware
│   ├── server.js            # Entry point
│   ├── package.json
│   ├── .env.example
│   └── .gitignore
│
└── README.md
```

## API Routes

| Method | Route                          | Description                       | Protected |
|--------|---------------------------------|------------------------------------|-----------|
| POST   | `/api/auth/signup`              | Register a new user                | No |
| POST   | `/api/auth/login`                | Log in and receive a JWT           | No |
| GET    | `/api/auth/verify-email/:token` | Verify a user's email              | No |
| GET    | `/api/auth/users`                | List all users (testing/admin)     | Yes (JWT) |

## Installation & Local Setup

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env
# edit .env with your real MongoDB URI, JWT secret, and email credentials
npm run dev
```
Server runs at `http://localhost:5000`.

### 2. Frontend

The frontend is plain HTML/CSS/JS — no build step needed.

- Open `frontend/index.html` directly in a browser, **or**
- Serve it with a tool like VS Code's "Live Server" extension at `http://localhost:5500`.

Make sure `FRONTEND_URL` in the backend `.env` matches the URL you serve the frontend from (for CORS + email verification links), and that `API_BASE_URL` in `frontend/js/api.js` points at your backend.

## Environment Variables (`backend/.env`)

```
MONGO_URI=your_mongodb_atlas_connection_string
PORT=5000
NODE_ENV=development
JWT_SECRET=your_long_random_secret
JWT_EXPIRES_IN=7d
FRONTEND_URL=http://localhost:5500
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_gmail_app_password
EMAIL_FROM="StudyFlow AI <your_email@gmail.com>"
```

> **Gmail tip:** You can't use your normal Gmail password with Nodemailer. Enable 2-Step Verification on your Google account, then generate an "App Password" and use that for `EMAIL_PASS`.

## MongoDB Atlas Setup

1. Create a free account at https://www.mongodb.com/cloud/atlas
2. Create a free M0 cluster.
3. Under **Database Access**, create a database user with a username/password.
4. Under **Network Access**, add IP `0.0.0.0/0` (allow from anywhere) for development/deployment simplicity.
5. Click **Connect → Drivers**, copy the connection string, and paste it into `MONGO_URI` in your `.env` (replace `<username>` and `<password>`).

## Deployment Guide

### Backend → Render

1. Push your code to GitHub (see guide below).
2. Go to https://render.com → **New → Web Service** → connect your GitHub repo.
3. Set **Root Directory** to `backend`.
4. Build Command: `npm install`
5. Start Command: `npm start`
6. Add all variables from `.env.example` under **Environment → Environment Variables**.
7. Deploy. Render gives you a URL like `https://studyflow-api.onrender.com`.

### Frontend → Vercel

1. Update `API_BASE_URL` in `frontend/js/api.js` to your Render backend URL, e.g.
   `https://studyflow-api.onrender.com/api/auth`
2. Go to https://vercel.com → **New Project** → import your GitHub repo.
3. Set **Root Directory** to `frontend`.
4. Framework Preset: **Other** (static site, no build step).
5. Deploy. Vercel gives you a URL like `https://studyflow-ai.vercel.app`.
6. Go back to Render and update `FRONTEND_URL` to this Vercel URL, then redeploy the backend (needed for CORS and email verification links).

## GitHub Upload Guide

```bash
cd studyflow-ai
git init
git add .
git commit -m "Initial commit: StudyFlow AI SaaS project"
git branch -M main
git remote add origin https://github.com/<your-username>/studyflow-ai.git
git push -u origin main
```

> The `backend/.gitignore` already excludes `node_modules/` and `.env`, so your secrets won't be pushed. Always double check before pushing.

## Security Features Implemented

- Passwords hashed with **bcrypt** before storage
- **JWT** issued on signup/login for stateless authentication
- **helmet** for secure HTTP headers
- **cors** restricted to the configured frontend origin
- Server-side **input validation** (and matching client-side validation)
- Environment secrets kept out of source control via **dotenv** + `.gitignore`

## Known Limitations (Good "Future Scope" Talking Points)

- No password reset / forgot-password flow yet
- No rate limiting on login attempts
- Email verification token does not expire
- No refresh token rotation (JWT only, single long-lived token)

## Troubleshooting: Backend Not Connecting

If your live frontend loads fine but Sign Up / Log In does nothing or shows "Could not reach the server":

1. **Is the backend actually deployed?** `http://localhost:5000` only exists on your own computer — a live website (GitHub Pages, Netlify, Vercel) can never reach it. The backend must be deployed somewhere public, like Render.
2. **Does `frontend/js/api.js` point to the live backend?** Open the file and check:
   ```js
   const API_BASE_URL = "https://your-backend-name.onrender.com/api/auth";
   ```
   It must NOT say `localhost` if you're testing the live site. After changing this, commit and push so GitHub Pages redeploys.
3. **Is CORS configured correctly?** In your Render environment variables, `FRONTEND_URL` must exactly match your live frontend URL, e.g.:
   ```
   FRONTEND_URL=https://rethika-2782.github.io
   ```
   Then redeploy the backend on Render for the change to take effect.
4. **Is MongoDB reachable from Render?** If using MongoDB Atlas, double check Network Access allows `0.0.0.0/0`, and `MONGO_URI` in Render's environment variables is correct.
5. **Check the browser console** (F12 → Console/Network tab) for the exact error — a CORS error, a 404, or "failed to fetch" each point to a different one of the issues above.
6. **Free Render backends sleep when idle** — the first request after inactivity can take 30–60 seconds to wake up and may appear to "hang" or time out once. Try the request again after a few seconds.
