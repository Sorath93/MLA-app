# Auth Service

This Auth Service provides user authentication functionality, including signup and login capabilities. It is designed to handle user registration and password management.

## Features

- User signup with email and password
- User login with email and password
- Password hashing and storage


### Signup

URL: /api/auth/signup

### Login

URL: /api/auth/login

## Authentication Flow

#### Signup:

User sends a POST request to the /signup endpoint with their email and password.
The service checks if the email already exists. If not, it hashes the password and stores the user details in the database.

#### Login:

User sends a POST request to the /login endpoint with their email and password.
The service verifies the email and password. If valid, it generates a JWT token and sends it back to the user.
Technologies Used


## Swagger Documentation

For detailed API documentation, you can access the Swagger UI at: 
http://localhost:8080/swagger-ui.html
