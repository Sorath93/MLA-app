package com.authservice.auth.exceptions;

import lombok.Getter;

@Getter
public enum ErrorCode {
    INTERNAL_ERROR(0),
    INVALID_CREDENTIALS(1),
    DUPLICATE_USER(2),
    BAD_REQUEST(3);

    private final String code;

    ErrorCode(final int codeSuffix) {
        this.code = "AUTH_SERVICE" + codeSuffix;
    }
}
