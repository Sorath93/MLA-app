package com.authservice.auth;

import lombok.Getter;

@Getter
public enum ErrorCode {
    INTERNAL_ERROR(0),
    INVALID_CREDENTIALS(1),
    BAD_REQUEST(2);

    private final String code;

    ErrorCode(final int codeSuffix) {
        this.code = "AUTH_SERVICE" + codeSuffix;
    }
}
