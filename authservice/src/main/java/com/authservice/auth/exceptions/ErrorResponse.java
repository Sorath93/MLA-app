package com.authservice.auth.exceptions;

import lombok.Getter;
import lombok.Setter;
import org.springframework.http.HttpStatus;

@Getter
@Setter
public class ErrorResponse {

    private int statusCode;
    private String message;


    public ErrorResponse(HttpStatus status, String message) {
        this.statusCode = status.value(); // Getting the numeric HTTP status code
        this.message = message;

    }

}