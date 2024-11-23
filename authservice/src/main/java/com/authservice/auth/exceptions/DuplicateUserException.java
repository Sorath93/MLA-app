package com.authservice.auth.exceptions;

import static com.authservice.auth.exceptions.ErrorCode.DUPLICATE_USER;
import static com.authservice.auth.exceptions.ErrorCode.INVALID_CREDENTIALS;
import static org.springframework.http.HttpStatus.FORBIDDEN;
import static org.springframework.http.HttpStatus.NOT_FOUND;

public class DuplicateUserException extends DownstreamException {

    public DuplicateUserException(final String message) {
        super(NOT_FOUND, DUPLICATE_USER, message);
    }
}
