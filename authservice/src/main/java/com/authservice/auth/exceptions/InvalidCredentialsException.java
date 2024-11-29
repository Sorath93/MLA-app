package com.authservice.auth.exceptions;

import static org.springframework.http.HttpStatus.FORBIDDEN;

public class InvalidCredentialsException extends DownstreamException {

    public InvalidCredentialsException(final String message) {
        super(FORBIDDEN, message);
    }
}
