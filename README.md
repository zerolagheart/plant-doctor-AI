# 🌿 Plant Doctor AI - Enterprise SaaS Platform

[![Stack](https://img.shields.io/badge/Stack-React%20%7C%20FastAPI%20%7C%20PyTorch%20%7C%20OpenCV-emerald)](#)
[![License](https://img.shields.io/badge/License-MIT-blue)](#)

**Plant Doctor AI** is a production-grade full-stack SaaS application for plant pathology identification, leaf lesion bounding box visualization, treatment plan generation, recovery tracking, botanical knowledge base, and agronomic analytics.

---

## 🏗 Repository Structure

```
plant-doctor-ai/
├── docker-compose.yml          # Multi-container orchestration (Postgres, FastAPI, Nginx)
├── README.md                   # System documentation
├── .env.example                # Environment variables template
├── backend/                    # Python FastAPI Backend
│   ├── Dockerfile
│   ├── requirements.txt
│   ├── alembic.ini
│   ├── .env.example
│   └── app/
│       ├── main.py             # FastAPI entrypoint with CORS & static mounts
│       ├── config.py           # Pydantic Settings configuration
│       ├── database.py         # Async SQLAlchemy 2.0 Engine & session management
│       ├── models/             # User, Scan, Plant, Disease, Community ORM Models
│       ├── schemas/            # Pydantic v2 Request & Response Schemas
│       ├── api/                # Auth, Scans, Plants, Diseases, Analytics, Community API Routers
│       ├── services/           # PyTorch Inference Engine & OpenCV Image Processor
│       └── seed/               # Botanical sample catalog database seed script
└── frontend/                   # React + TypeScript + Vite Frontend
    ├── Dockerfile
    ├── package.json
    ├── vite.config.ts
    ├── tailwind.config.js
    └── src/
        ├── index.css           # Glassmorphism design system & laser scan keyframes
        ├── types/              # TypeScript Interfaces (User, ScanResult, Plant, Disease)
        ├── services/           # Axios API Client with JWT Interceptors & Mock Fallbacks
        ├── store/              # Zustand Stores (Auth, Theme, Scan, Library)
        ├── hooks/              # WebRTC Live Camera Custom Hook (`useCamera`)
        ├── components/         # Reusable UI & Layout Components (Sidebar, Navbar, Modal, etc.)
        └── pages/              # Dashboard, Scanner, History, Libraries, Analytics, Community, Settings
```

---

## ⚡ Tech Stack

### Frontend
- **Framework**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS + Glassmorphism UI tokens
- **Animations**: Framer Motion
- **State Management**: Zustand
- **Routing**: React Router v6
- **Charts & Visuals**: Recharts
- **Icons**: Lucide React

### Backend
- **Framework**: Python 3.11 + FastAPI
- **Computer Vision**: OpenCV (`opencv-python-headless`) for contour extraction & leaf lesion masks
- **AI Neural Net**: PyTorch (`torch`, `torchvision`) ResNet/MobileNet vision pathology classifier
- **Database ORM**: SQLAlchemy 2.0 (Async) + Alembic
- **Database Engine**: PostgreSQL (or SQLite fallback for zero-config local testing)
- **Authentication**: JWT Tokens + bcrypt password hashing

---

## 🚀 Quick Start (Local Development)

### 1. Backend Setup
```bash
cd backend
python -m venv venv
# On Windows:
venv\Scripts\activate
# On Linux/macOS:
source venv/bin/activate

pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```
*Backend API Docs will be live at: `http://localhost:8000/docs`*

### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
*Frontend web application will run at: `http://localhost:3000`*

---

## 🐳 Docker Deployment

To launch the full production stack (PostgreSQL + FastAPI + Nginx Frontend):

```bash
docker-compose up --build -d
```

---

## 📡 REST API Documentation Overview

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/v1/auth/register` | Register new user account |
| `POST` | `/api/v1/auth/login` | Obtain JWT Access Token |
| `POST` | `/api/v1/scans/analyze` | Upload leaf photo for OpenCV & PyTorch AI pathology diagnosis |
| `GET` | `/api/v1/scans` | List user scan diagnosis history |
| `GET` | `/api/v1/scans/{id}` | Get detailed scan report with bounding boxes |
| `PUT` | `/api/v1/scans/{id}/recovery` | Update plant recovery status & care log notes |
| `GET` | `/api/v1/plants` | Query searchable botanical plant library |
| `GET` | `/api/v1/diseases` | Query plant pathology disease encyclopedia |
| `GET` | `/api/v1/analytics/overview` | Fetch SaaS analytics KPI metrics & health trend charts |
| `GET` | `/api/v1/community/posts` | Fetch community agronomy Q&A forum feed |

---

## 📜 License
Licensed under the MIT License.
