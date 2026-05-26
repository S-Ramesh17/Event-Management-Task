# ⚡ EventForce — AI-Enabled Event Management & Workforce Platform

A beginner-friendly MERN stack app to manage events, assign staff, track tasks, and get smart AI-like suggestions.

---

## 📁 Folder Structure

```
project/
├── client/                    # React frontend
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Card.js
│   │   │   ├── Navbar.js
│   │   │   ├── TaskCard.js
│   │   │   └── ProtectedRoute.js
│   │   ├── pages/
│   │   │   ├── LoginPage.js
│   │   │   ├── RegisterPage.js
│   │   │   ├── AdminDashboard.js
│   │   │   └── StaffDashboard.js
│   │   ├── context/
│   │   │   └── AuthContext.js
│   │   ├── hooks/
│   │   │   └── useFetch.js
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.js
│   │   ├── App.css
│   │   └── index.js
│   └── package.json
│
├── server/                    # Node.js + Express backend
│   ├── models/
│   │   ├── User.js
│   │   ├── Event.js
│   │   └── Task.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── eventRoutes.js
│   │   ├── taskRoutes.js
│   │   └── userRoutes.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── eventController.js
│   │   ├── taskController.js
│   │   └── userController.js
│   ├── db.js
│   ├── index.js
│   ├── .env.example
│   └── package.json
│
├── package.json               # Root scripts
└── README.md
```

---

## 🚀 Setup Instructions

### Step 1 — Clone / Download the project

```bash
# If using git:
git clone <your-repo-url>
cd project
```

### Step 2 — Set up MongoDB Atlas (Free)

1. Go to [https://www.mongodb.com/atlas](https://www.mongodb.com/atlas)
2. Create a free account and a free cluster
3. Click **Connect** → **Connect your application**
4. Copy the connection string (looks like `mongodb+srv://...`)

### Step 3 — Configure Environment Variables

```bash
# In the server folder, copy the example file
cd server
cp .env.example .env
```

Open `server/.env` and fill in:
```
PORT=5000
MONGO_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/event_management?retryWrites=true&w=majority
```
> Replace `YOUR_USERNAME` and `YOUR_PASSWORD` with your MongoDB Atlas credentials.

### Step 4 — Install Dependencies

```bash
# From the root folder:
cd server && npm install
cd ../client && npm install
```

**Or** from root if you have concurrently installed:
```bash
npm install
npm run install-all
```

### Step 5 — Run the Application

**Option A: Run both together (from root)**
```bash
npm install          # installs concurrently
npm run dev          # starts both backend and frontend
```

**Option B: Run separately (two terminals)**
```bash
# Terminal 1 — Backend
cd server
npm run dev          # runs on http://localhost:5000

# Terminal 2 — Frontend
cd client
npm start            # runs on http://localhost:3000
```

### Step 6 — Open the App

Visit: [http://localhost:3000](http://localhost:3000)

---

## 🔑 Default Login Credentials

| Role  | Email            | Password |
|-------|------------------|----------|
| Admin | admin@test.com   | 1234     |
| Staff | staff@test.com   | 1234     |

> These are created automatically when the server starts if they don't exist.

---

## 📡 API Endpoints

| Method | Endpoint                    | Description                  |
|--------|-----------------------------|------------------------------|
| POST   | /api/auth/register          | Register new staff           |
| POST   | /api/auth/login             | Login user                   |
| POST   | /api/events                 | Create event (admin)         |
| GET    | /api/events                 | Get all events               |
| POST   | /api/tasks                  | Create task (admin)          |
| GET    | /api/tasks                  | Get all tasks                |
| GET    | /api/tasks/my/:userId       | Get tasks for staff member   |
| PUT    | /api/tasks/:id              | Update task status           |
| GET    | /api/tasks/suggest-staff    | AI: Get available staff      |
| GET    | /api/users                  | Get all users                |
| GET    | /api/users/staff            | Get only staff members       |

---

## 🤖 AI-Like Smart Features

1. **Staff Availability Suggestions** — Sorts staff by number of active tasks (least busy shown first)
2. **Urgent Task Highlighting** — Tasks with deadline within 2 days get a red urgent banner
3. **Priority Sorting** — Tasks sorted by deadline automatically

---

## 🌐 Deployment

### Backend (Render.com — Free)
1. Push your code to GitHub
2. Go to [render.com](https://render.com) and create a **Web Service**
3. Connect your GitHub repo, select the `server` folder as root
4. Set **Build Command**: `npm install`
5. Set **Start Command**: `node index.js`
6. Add environment variable: `MONGO_URI=your_atlas_uri`

### Frontend (Vercel or Netlify — Free)
1. Go to [vercel.com](https://vercel.com)
2. Import your GitHub repo, set **Root Directory** to `client`
3. Set **Build Command**: `npm run build`
4. Add environment variable if needed: change the proxy or `baseURL` in `api.js` to your Render backend URL

> After deploying backend, update `client/src/services/api.js`:
> ```js
> const API = axios.create({ baseURL: 'https://your-render-app.onrender.com/api' });
> ```

---

## 🧠 Tech Stack

- **Frontend**: React 18 (useState, useEffect, useContext, custom hooks)
- **Backend**: Node.js + Express
- **Database**: MongoDB Atlas + Mongoose
- **Auth**: bcryptjs (password hashing) + localStorage (session)
- **HTTP Client**: Axios
- **Styling**: Pure CSS with CSS Variables

---

## 💡 Tips for Beginners

- All API calls are in `client/src/services/api.js` — easy to find and change
- The `AuthContext.js` shows how to share state across components
- `useFetch.js` is a reusable custom hook pattern
- Backend controllers are separate from routes for clean code
- Comments in every file explain what each part does
