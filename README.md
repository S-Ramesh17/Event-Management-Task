**EventForce — Simple Version**

A basic web app to:

* Create events
* Assign tasks
* Manage staff
* Track work

---

# 📁 **Simple Folder Structure**

```
project/
├── client/ (React)
│   ├── src/
│   │   ├── pages/
│   │   ├── components/
│   │   ├── App.js
│   │   └── index.js
│
├── server/ (Node + Express)
│   ├── models/
│   ├── routes/
│   ├── controllers/
│   ├── index.js
│   └── db.js
```

---

# 🚀 **How to Run (Simple Steps)**

### 1. Install

```bash
cd server && npm install
cd ../client && npm install
```

### 2. Run backend

```bash
cd server
npm run dev
```

### 3. Run frontend

```bash
cd client
npm start
```

---

# 🔑 **Default Login**

* Admin → [admin@test.com](mailto:admin@test.com) / 1234
* Staff → [staff@test.com](mailto:staff@test.com) / 1234

---

# 📡 **Main Features**

### 👑 Admin

* Create event
* Create tasks
* Assign staff

### 👤 Staff

* View tasks
* Update status

---

# 🤖 **Simple AI Features**

(Keep it easy to explain)

1. **Suggest staff**
   👉 Shows least busy staff first

2. **Urgent tasks**
   👉 Highlight tasks near deadline

3. **Auto sorting**
   👉 Tasks sorted by deadline

---

# 📡 **Important APIs**

```
POST /api/auth/login
POST /api/events
GET  /api/events
POST /api/tasks
GET  /api/tasks
PUT  /api/tasks/:id
```

---

# 🌐 **Deployment**

* Backend → Render
* Frontend → Vercel

---

# 🧠 **Tech Used**

* React
* Node.js
* Express
* MongoDB
* CSS