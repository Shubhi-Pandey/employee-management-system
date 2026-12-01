# Employee Management System (MERN)

Admin dashboard to manage employee records — MongoDB, Express.js, React (Vite), Node.js.

## Features
- Responsive dashboard with employee table and summary stats
- Add / Edit / Delete employees (modal form with client + server validation)
- Search (name, email, phone, department, designation) and Active/Inactive filter
- Employee details view
- Loading, empty and error states; toast notifications
- REST API with validation, duplicate-email detection and centralized error handling

## Project Structure
```
employee-management-system/
├── backend/   (Express + Mongoose API)
└── frontend/  (React + Vite)
```

## Prerequisites
- Node.js 18+
- MongoDB running locally, or a MongoDB Atlas connection string

## Setup

### 1. Backend
```bash
cd backend
npm install
cp .env.example .env      # edit MONGO_URI if needed
npm run dev               # http://localhost:5000
# optional sample data:
node seed.js
```

### 2. Frontend
```bash
cd frontend
npm install
npm run dev               # http://localhost:5173
```
The Vite dev server proxies `/api` to `http://localhost:5000`.
For a deployed backend, set `VITE_API_URL` (e.g. `https://api.example.com/api`).

## API Endpoints
| Method | Endpoint             | Description                             |
|--------|----------------------|-----------------------------------------|
| POST   | /api/employees       | Add employee                            |
| GET    | /api/employees       | List all (`?search=` & `?status=`)      |
| GET    | /api/employees/:id   | Get one employee                        |
| PUT    | /api/employees/:id   | Update employee                         |
| DELETE | /api/employees/:id   | Delete employee                         |

### Employee Schema
`name, email (unique), phone, department, designation, joiningDate, status (Active | Inactive)`

### Sample request
```bash
curl -X POST http://localhost:5000/api/employees \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@company.com","phone":"9876543210","department":"Engineering","designation":"Developer","joiningDate":"2024-05-01","status":"Active"}'
```

## Error Responses
- `400` validation failed / invalid ID
- `404` employee not found
- `409` duplicate email
- `500` server error

## Screenshots
Add screenshots / demo link here.
