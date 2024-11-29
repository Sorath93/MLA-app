package com.authservice.auth.exceptions;

import static org.springframework.http.HttpStatus.BAD_REQUEST;

public class DuplicateUserException extends DownstreamException {

    public DuplicateUserException(final String message) {
        super(BAD_REQUEST, message);
    }
}
