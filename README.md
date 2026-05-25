# Webhook Management System - Frontend

A modern React frontend for managing, triggering, and monitoring webhooks with a clean dashboard UI.

---

# Features

* User Authentication (Login & Registration)
* Create Webhooks
* Trigger Webhooks
* View Webhook Logs
* Delete Webhooks
* Responsive Dashboard UI
* Protected Routes using JWT Authentication
* Toast Notifications
* Modern Dark Theme UI

---

# Tech Stack

* React.js
* React Router DOM
* Axios
* Tailwind CSS
* React Hot Toast
* Vite

---

# Folder Structure

```bash
src/
│
├── components/
│   ├── common/
│   │   ├── Layout.jsx
│   │   ├── Navbar.jsx
│   │   └── Sidebar.jsx
│   │
│   └── ui/
│
├── pages/
│   ├── HomePage.jsx
│   ├── LoginPage.jsx
│   ├── RegisterPage.jsx
│   ├── CreateWebhookPage.jsx
│   └── LogsPage.jsx
│
├── services/
│   └── webhookService.js
│
├── context/
│   └── AuthContext.jsx
│
├── routes/
│   └── ProtectedRoute.jsx
│
├── App.jsx
└── main.jsx
```

---

# Installation

## Clone Repository

```bash
git clone <YOUR_FRONTEND_REPOSITORY_URL>
```

## Navigate to Project

```bash
cd frontend
```

## Install Dependencies

```bash
npm install
```

---

# Environment Variables

Create a `.env` file in the root directory.

```env
VITE_API_URL=http://localhost:5000/api
```

---

# Run Project

```bash
npm run dev
```

Frontend will run on:

```bash
http://localhost:5173
```

---

# API Integration

The frontend communicates with the backend using Axios.

Example:

```js
const response = await axios.post(
  `${API_URL}/webhooks/trigger`,
  {
    webhookId,
    payload,
  },
  {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }
);
```

---

# Authentication Flow

1. User registers using email and password
2. User logs in
3. JWT token is stored in localStorage
4. Protected routes validate authentication
5. Token is sent in Authorization headers for API requests

---

# Webhook Flow

## Create Webhook

Users can create webhooks by providing:

* Name
* Webhook URL
* Event Type
* Secret Key

## Trigger Webhook

Users can trigger webhooks manually with custom payloads.

## Logs

Users can monitor:

* Delivery status
* Response data
* Payload sent
* Timestamp

---

# UI Design

The frontend uses:

* Tailwind CSS
* Dark dashboard theme
* Glassmorphism effects
* Gradient highlights
* Responsive layouts
`+
---

# Design Decisions

## React Context API

Used for authentication state management.

## Axios Service Layer

All API requests are centralized inside service files for better maintainability.

## Reusable Layout Components

Navbar, Sidebar, and Layout components are reused across pages.

## Protected Routes

Ensures only authenticated users can access dashboard pages.

---

# Future Improvements

* WebSocket live logs
* Webhook retry mechanism
* Event filtering
* Search & pagination for logs
* Theme switcher
* Webhook signature verification
* Role-based access

---

# Screens

* Login Page
* Register Page
* Dashboard
* Create Webhook Page
* Logs Page

---

# Author

Darshan P
