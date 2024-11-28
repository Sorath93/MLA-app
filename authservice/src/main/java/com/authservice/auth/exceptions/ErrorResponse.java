package com.authservice.auth.exceptions;

import org.springframework.http.HttpStatus;

public class ErrorResponse {

    private int statusCode;
    private String message;

    public ErrorResponse(HttpStatus status, String message) {
        this.statusCode = status.value(); // Getting the numeric HTTP status code
        this.message = message;
    }

    // Getters and setters
    public int getStatusCode() {
        return statusCode;
    }

    public void setStatusCode(int statusCode) {
        this.statusCode = statusCode;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }
}

