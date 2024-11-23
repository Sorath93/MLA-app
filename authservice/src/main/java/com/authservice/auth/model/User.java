package com.authservice.auth.model;

import java.time.LocalDateTime;
import lombok.Getter;
import lombok.Setter;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Getter
@Setter
@Document(collection = "users")
public class User {

    @Id
    private String id;
    private String username;
    private String password;
    private int failedAttempts;
    private LocalDateTime lockoutTime;

    public User() {
    }

    public User(String username, String password, int failedAttempts, LocalDateTime lockoutTime) {
        this.username = username;
        this.password = password;
        this.failedAttempts = failedAttempts;
        this.lockoutTime = lockoutTime;
    }

}
