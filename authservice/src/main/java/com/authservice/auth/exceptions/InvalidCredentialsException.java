package com.authservice.auth.exceptions;

import static com.authservice.auth.exceptions.ErrorCode.INVALID_CREDENTIALS;
import static org.springframework.http.HttpStatus.FORBIDDEN;

public class InvalidCredentialsException extends DownstreamException {

    public InvalidCredentialsException(final String message) {
        super(FORBIDDEN, INVALID_CREDENTIALS, message);
    }
}
