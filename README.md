# 🏙️ Madanapalle Smart City Guide - Full Stack (Django + React)

A modern, responsive full-stack city guide web application for **Madanapalle** built with **Django REST Framework (Python)** and **React (Vite)**.

---

## 🌟 Highlights & Features

- **🐍 Django REST Framework Backend**:
  - SQLite database persistence with ORM models for `Place`, `Review`, and `EmergencyContact`.
  - Filter by 7 categories (Malls, Dining, Theaters, Bus Stands, Hospitals, Tourist Spots, Colleges).
  - Search query filtering across place titles, info, and address.
  - Review submission endpoint (`POST /api/places/<id>/reviews/`).
  - Emergency contacts endpoint (`GET /api/emergency/`).
  - **Django Admin Panel** to manage city listings (`http://127.0.0.1:8000/admin/`).

- **🎨 React Frontend UI**:
  - Styled with your signature project color scheme (`#e0f7ff` sky blue, `#001f3f` navy gradients, `#003b73` text, `#b9ecff` category badges).
  - Light & Dark mode support with instant theme toggle.
  - Interactive Search & Filter controls (Category, Minimum Rating, Sort order).
  - Saved Bookmarks persisted in `localStorage`.
  - Details Modal with Google Maps navigation link (`maps.google.com`) and venue calling (`tel:`).
  - Emergency Hotlines popup modal.

---

## 📁 Project Structure

```
cityguid/
├── cityguid_backend/                 # Django REST API Backend (Port 8000)
│   ├── manage.py                     # Django CLI
│   ├── db.sqlite3                    # SQLite Database
│   ├── cityguid_backend/             # Settings, CORS, URLs
│   └── api/                          # Models, Serializers, Views, Admin
│       ├── models.py
│       ├── serializers.py
│       ├── views.py
│       ├── admin.py
│       └── management/commands/
│           ├── seed_db.py            # Database seeder
│           └── create_admin.py       # Admin superuser creator
│
└── cityguid-react/                   # React Frontend App (Port 5174)
    ├── index.html
    ├── src/
    │   ├── api.js                    # API client fetching from Django server
    │   ├── App.jsx                   # React UI Components
    │   └── styles.css                # Signature #e0f7ff stylesheet
    └── package.json
```

---

## 🚀 How to Run the Application

### 1. Start Django REST Backend Server
```bash
cd cityguid_backend

# Install dependencies (if not already installed)
pip install -r requirements.txt

# Run migrations & seed data (already completed)
python manage.py migrate
python manage.py seed_db
python manage.py create_admin

# Start Django dev server
python manage.py runserver 8000
```
- **API Base URL**: `http://127.0.0.1:8000/api/`
- **Health Check**: `http://127.0.0.1:8000/api/health/`
- **Django Admin Panel**: `http://127.0.0.1:8000/admin/` (Login: `pavankumar` / `pavankumar`)

---

### 2. Start React Frontend
```bash
cd cityguid-react

# Install dependencies (if needed)
npm install

# Start Vite dev server
npm run dev
```
- **Frontend App URL**: `http://localhost:5174/`

---

## 🔌 API Endpoints Reference

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health/` | API Server Health Status |
| `GET` | `/api/places/` | List places (filters: `category`, `search`, `min_rating`, `sort`) |
| `GET` | `/api/places/<place_id>/` | Single venue details |
| `POST` | `/api/places/<place_id>/reviews/` | Add visitor review to SQLite DB |
| `GET` | `/api/emergency/` | Get emergency helpline contacts |

---

## 👤 Author & License
- **Created by**: Pavankumar
- **License**: MIT
