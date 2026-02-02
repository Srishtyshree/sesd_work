# 🛒 Product Management API (TypeScript Student Project)

Welcome to my **Product Management System** backend! I built this project using **TypeScript**, **Node.js**, and **MongoDB** to demonstrate clean coding practices, authentication, and CRUD logic.

## 🌟 Project Highlights

-   **TypeScript Focused**: Used clear interfaces for Models and Controllers to ensure type safety.
-   **Security**: Implemented **JWT (JSON Web Tokens)** to protect sensitive routes.
-   **Student Friendly**: The code is heavily commented to explain the "Why" behind the "What"—perfect for learning!
-   **Efficient Features**: Includes built-in search, category filtering, and pagination.

## 🛠️ How I Built This (Architecture)

I used a direct **Controller-Model** pattern. This makes the code easy to read without over-complicating things with too many layers:

1.  **Models**: Define our data (Users & Products).
2.  **Middlewares**: Handle "cross-cutting" tasks like checking if someone is logged in (`auth.ts`) or catching errors (`error.ts`).
3.  **Controllers**: The "brains" of the app where our API logic lives.
4.  **Routes**: Where we define our URL structure.

## 🚀 Getting Started

### 1. Requirements
-   Node.js installed
-   MongoDB (local or atlas)

### 2. Setup
1.  Install the tools:
    ```bash
    npm install
    ```
2.  Setup your `.env` file (see example below).
3.  Launch the server!
    ```bash
    npm run dev
    ```

### 3. Environment Variables (.env)
```text
PORT=5000
MONGO_URI=mongodb://localhost:27017/my_project
JWT_SECRET=anything_you_want_here
NODE_ENV=development
```

## 🛤️ API Roadmap

### Authentication
-   `POST /api/auth/register` - Create a new account
-   `POST /api/auth/login` - Get access token
-   `GET /api/auth/me` - View your own profile (requires token)

### Products
-   `GET /api/products` - List all products (supports `?search=phone`, `?page=2`, etc.)
-   `POST /api/products` - Add a new product (🔒 Login required)
-   `GET /api/products/:id` - View product details
-   `PUT /api/products/:id` - Update a product (🔒 Login required)
-   `DELETE /api/products/:id` - Delete a product (🔒 Login required)

---
*Built with ❤️ by a TypeScript Learner*
