# My Blog App

A full-stack blogging application built with React, Node.js, Express, and PostgreSQL.

## 🌐 Live Demo

[Visit My Blog App](https://blog-app-frontend-ten-black.vercel.app/)

## 📸 Screenshots

### Blog Post and Comments

![Blog Post](screenshots/blog-post.png)

## ✨ Features

- Create blog posts
- View all blog posts
- Edit existing posts
- Delete blog posts
- Add comments to posts
- View comments
- Delete comments
- PostgreSQL database relationships
- Automatic comment deletion when a post is deleted

## 🛠️ Technologies Used

### Frontend
- React
- Vite
- JavaScript
- CSS

### Backend
- Node.js
- Express.js
- PostgreSQL
- pg
- CORS
- dotenv

## 📁 Project Structure

```text
blog-app/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── routes/
│   ├── server.js
│   ├── package.json
│   └── .gitignore
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   └── .gitignore
├── screenshots/
│   └── blog-post.png
└── .gitignore
```

## ⚙️ Run Locally

### 1. Backend

```bash
cd backend
npm install
npm start
```

Backend runs at `http://localhost:5001`.

Configure your PostgreSQL credentials in the backend `.env` file.

### 2. Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at `http://localhost:5173`.

## 🗄️ Database

Database name: `blog_app`

Tables:
- `posts`
- `comments`

Each post can have multiple comments. Comments are connected to posts through `post_id`.

Deleting a post automatically deletes its associated comments using PostgreSQL's `ON DELETE CASCADE`.

## 🔗 API Endpoints

### Posts

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/posts` | Get all posts |
| GET | `/api/posts/:id` | Get one post |
| POST | `/api/posts` | Create a post |
| PUT | `/api/posts/:id` | Update a post |
| DELETE | `/api/posts/:id` | Delete a post |

### Comments

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/comments/:postId` | Get post comments |
| POST | `/api/comments/:postId` | Add a comment |
| DELETE | `/api/comments/:id` | Delete a comment |

## 👨‍💻 Author

Created as part of my full-stack web development learning journey.

**GitHub:** [DARKSEID09](https://github.com/DARKSEID09)