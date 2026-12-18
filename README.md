# User Management REST API

A RESTful API developed using Node.js and Express.js to manage user records through CRUD operations.

## Tech Stack
- Node.js
- Express.js
- JavaScript
- UUID
- Postman

## Key Features
- Create, retrieve, update, and delete users.
- Unique user identification using UUID.
- Input validation and error handling.
- Duplicate email prevention.
- Appropriate HTTP status codes.
- In-memory data storage.

## API Endpoints

Base URL: `http://localhost:5000/api/users`

| Method | Endpoint | Description |
|---|---|---|
| POST | `/` | Create a user |
| GET | `/` | Retrieve all users |
| GET | `/:id` | Retrieve user by ID |
| PUT | `/:id` | Update user details |
| DELETE | `/:id` | Delete a user |

## Installation & Setup

1. Clone the repository.
2. Install dependencies:

   `npm install`

3. Start the development server:

   `npm run dev`

4. Access the API at `http://localhost:5000`.

## Testing

All API endpoints and input validation scenarios were tested using Postman.

## Data Storage

User records are maintained in an in-memory array. Data is reset whenever the server restarts.

## Internship

Developed as part of the Backend Web Development Internship at Prodigy InfoTech.