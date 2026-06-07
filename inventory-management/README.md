# 📦 StockFlow — Inventory & Order Management System

A full-stack Inventory and Order Management System built with **FastAPI**, **React**, and **PostgreSQL**, fully containerized with **Docker**.

---

## 🏗️ Architecture

```
inventory-management/
├── backend/                  # FastAPI Python backend
│   ├── app/
│   │   ├── core/database.py  # SQLAlchemy DB config
│   │   ├── models/models.py  # DB models (Product, Customer, Order)
│   │   ├── schemas/          # Pydantic request/response schemas
│   │   ├── routes/           # API route handlers
│   │   └── main.py           # FastAPI app entry point
│   ├── Dockerfile
│   └── requirements.txt
├── frontend/                 # React + Vite frontend
│   ├── src/
│   │   ├── api/client.js     # Axios API calls
│   │   ├── components/       # Sidebar, shared UI
│   │   ├── pages/            # Dashboard, Products, Customers, Orders
│   │   └── App.jsx
│   ├── Dockerfile
│   └── nginx.conf
├── docker-compose.yml
└── .env
```

---

## ✅ Features

- **Products**: CRUD with unique SKU enforcement, stock tracking, category tagging, low-stock alerts
- **Customers**: CRUD with unique email enforcement
- **Orders**: Place orders with multiple items, automatic stock deduction, insufficient stock validation, status lifecycle management
- **Dashboard**: Live stats — total revenue, product count, pending orders, low-stock alerts
- **Business Rules**:
  - Unique product SKUs
  - Unique customer emails
  - Orders rejected when stock is insufficient
  - Stock automatically reduced on order placement
  - Stock restored when an order is deleted

---

## 🚀 Quick Start (Docker)

### 1. Clone the repo

```bash
git clone https://github.com/YOUR_USERNAME/inventory-management.git
cd inventory-management
```

### 2. Configure environment

```bash
cp .env.example .env   # Edit if needed — defaults work out of the box
```

### 3. Run everything

```bash
docker-compose up --build
```

### 4. Access the app

| Service   | URL                          |
|-----------|------------------------------|
| Frontend  | http://localhost:3000        |
| Backend API | http://localhost:8000      |
| API Docs  | http://localhost:8000/docs   |

---

## 🐳 Docker Hub — Push Image

```bash
# Login
docker login

# Build backend image
docker build -t YOUR_DOCKERHUB_USERNAME/inventory-backend:latest ./backend

# Push
docker push YOUR_DOCKERHUB_USERNAME/inventory-backend:latest

# Build frontend image
docker build -t YOUR_DOCKERHUB_USERNAME/inventory-frontend:latest ./frontend
docker push YOUR_DOCKERHUB_USERNAME/inventory-frontend:latest
```

---

## ☁️ Deployment

### Backend → Render.com (Free)

1. Go to [render.com](https://render.com) → New → Web Service
2. Connect your GitHub repo
3. Set:
   - **Root Directory**: `backend`
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
4. Add environment variable: `DATABASE_URL` → use Render's PostgreSQL instance URL
5. Deploy → copy the URL (e.g. `https://inventory-backend.onrender.com`)

### Frontend → Vercel (Free)

1. Go to [vercel.com](https://vercel.com) → New Project
2. Import your GitHub repo
3. Set:
   - **Root Directory**: `frontend`
   - **Framework**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Add environment variable: `VITE_API_URL` → your Render backend URL
5. Deploy → copy the frontend URL

### PostgreSQL → Render PostgreSQL (Free)

1. Render → New → PostgreSQL
2. Copy the **External Database URL**
3. Paste into backend `DATABASE_URL` env var on Render

---

## 🔌 API Endpoints

### Products
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/products/` | List all products |
| GET | `/api/products/{id}` | Get product by ID |
| POST | `/api/products/` | Create product |
| PUT | `/api/products/{id}` | Update product |
| DELETE | `/api/products/{id}` | Delete product |

### Customers
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/customers/` | List all customers |
| POST | `/api/customers/` | Create customer |
| PUT | `/api/customers/{id}` | Update customer |
| DELETE | `/api/customers/{id}` | Delete customer |

### Orders
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/orders/` | List all orders |
| POST | `/api/orders/` | Create order (validates stock) |
| PUT | `/api/orders/{id}` | Update order status |
| DELETE | `/api/orders/{id}` | Delete order (restores stock) |

---

## 🛠️ Local Development (without Docker)

### Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt

# Set DB URL (use local PostgreSQL or change to sqlite for testing)
export DATABASE_URL=postgresql://postgres:postgres@localhost:5432/inventory_db

uvicorn app.main:app --reload
```

### Frontend

```bash
cd frontend
npm install
echo "VITE_API_URL=http://localhost:8000" > .env
npm run dev
```

---

## 📋 Tech Stack

| Layer | Tech |
|-------|------|
| Backend | FastAPI, Python 3.11, SQLAlchemy, Pydantic v2 |
| Database | PostgreSQL 15 |
| Frontend | React 18, Vite, Axios |
| Styling | Pure CSS with custom design system |
| Container | Docker, Docker Compose |
| Deployment | Render (backend + DB), Vercel (frontend) |
