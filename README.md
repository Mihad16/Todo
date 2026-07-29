# Full-Stack Todo Application

A modern, responsive full-stack Todo application built with **Django 6 + Django REST Framework** backend, **React + Vite + Tailwind CSS** frontend, **SQLite** database, and **Axios** for API requests.

---

## Features

- **Full CRUD Operations**: Create, view, inline edit, toggle completion, and delete tasks.
- **Filter Tabs**: Filter tasks dynamically by **All**, **Pending**, and **Completed**.
- **RESTful API**: DRF `ModelViewSet` endpoints supporting JSON responses.
- **Modern UI Design**: Sleek dark mode design built with Tailwind CSS and Lucide React icons.

---

## Tech Stack

- **Backend**: Python 3, Django 6, Django REST Framework, django-cors-headers
- **Frontend**: React 19, Vite, Tailwind CSS v3, Axios, Lucide React
- **Database**: SQLite3

---

## Getting Started

### 1. Backend Setup

```bash
# Activate virtual environment
source venv/bin/activate

# Install Python dependencies
pip install -r requirements.txt

# Run database migrations
cd backend
python manage.py migrate

# Start Django development server
python manage.py runserver 8000
```

The Django REST API will run at `http://127.0.0.1:8000/api/todos/`.

---

### 2. Frontend Setup

```bash
# Open a new terminal tab and navigate to frontend
cd frontend

# Install Node dependencies
npm install

# Start Vite dev server
npm run dev
```

The React web app will run at `http://localhost:5173/`.

---

## License

Distributed under the MIT License. See [LICENSE](file:///Users/mihad/Documents/Todo/LICENSE) for details.
