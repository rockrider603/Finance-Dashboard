# 💰 Finance Dashboard Backend

A backend system for managing financial records, users, and role-based access for a finance dashboard application.

---

## 🚀 Features

* 👤 User Management (Admin only)
* 🔐 Role-Based Access Control (RBAC)
* 💰 Financial Records CRUD
* 📊 Dashboard Analytics APIs
* 🧾 Filtering & Query Support
* ⚠️ Validation & Error Handling

---


## 🏗️ Tech Stack

* Node.js
* Express.js
* MongoDB (Mongoose)
* Nodemon (Dev)

---

## Running the server

```
npm run dev
```


### 👤 User Routes (Admin only)

| Method | Endpoint       | Description   |
| ------ | -------------- | ------------- |
| POST   | /api/users     | Create user   |
| GET    | /api/users     | Get all users |
| PUT    | /api/users/:id | Update user   |
| DELETE | /api/users/:id | Delete user   |

---

### 💰 Record Routes

| Method | Endpoint         | Access                 |
| ------ | ---------------- | ---------------------- |
| POST   | /api/records     | Admin only             |
| GET    | /api/records     | Viewer, Analyst, Admin |
| PUT    | /api/records/:id | Admin only             |
| DELETE | /api/records/:id | Admin only             |

---

### 📊 Dashboard Routes

| Method | Endpoint                  | Access  |
| ------ | ------------------------- | ------- |
| GET    | /api/dashboard/income     | Viewer+ |
| GET    | /api/dashboard/expenses   | Viewer+ |
| GET    | /api/dashboard/categories | Viewer+ |

---

---
## 📌 Author

Krishanu Chakraborty

---
