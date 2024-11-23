package com.authservice.auth.exceptions;

import lombok.Getter;
import org.springframework.http.HttpStatus;

@Getter
public class DownstreamException extends RuntimeException {

    private final HttpStatus httpStatusCode;

    public DownstreamException(final HttpStatus status, final String message) {
        super(message);
        httpStatusCode = status;
    }

}
