package com.authservice.auth.exceptions;

import com.authservice.auth.ErrorCode;
import lombok.Getter;
import org.springframework.http.HttpStatus;

@Getter
public class DownstreamException extends RuntimeException {

    private final HttpStatus httpStatusCode;
    private final String errorCode;

    public DownstreamException(final HttpStatus status, final ErrorCode errorCode, final String message) {
        super(message);
        httpStatusCode = status;
        this.errorCode = errorCode.getCode();
    }

}
