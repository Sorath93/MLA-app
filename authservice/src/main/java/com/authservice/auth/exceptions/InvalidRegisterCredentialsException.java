package com.authservice.auth.exceptions;

import static org.springframework.http.HttpStatus.FORBIDDEN;

public class InvalidRegisterCredentialsException extends DownstreamException {

    public InvalidRegisterCredentialsException(final String message) {
        super(FORBIDDEN, message);
    }
}
