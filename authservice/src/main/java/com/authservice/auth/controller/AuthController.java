package com.authservice.auth.controller;

import com.authservice.auth.model.User;
import com.authservice.auth.service.AuthService;
import io.micrometer.core.annotation.Timed;
import io.micrometer.core.instrument.Counter;
import io.micrometer.core.instrument.MeterRegistry;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin(origins = "*", allowedHeaders = "*")
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private AuthService authService;

    private final Counter signupRequestsCounter;
    private final Counter loginRequestsCounter;


    @Autowired
    public AuthController(AuthService authService, MeterRegistry meterRegistry) {
        this.authService = authService;
        // Initialize counters
        this.signupRequestsCounter = meterRegistry.counter("auth_requests", "endpoint", "signup");
        this.loginRequestsCounter = meterRegistry.counter("auth_requests", "endpoint", "login");
    }

    @PostMapping("/signup")
    @Timed(value = "auth.signup.time", description = "Time taken for signup requests")
    public ResponseEntity<?> registerUser(@RequestBody User user) {
        signupRequestsCounter.increment(); // Increment signup request count
        return authService.registerUser(user);
    }

    @PostMapping("/login")
    @Timed(value = "auth.login.time", description = "Time taken for login requests")
    public ResponseEntity<?> authenticateUser(@RequestBody User user) {
        loginRequestsCounter.increment(); // Increment login request count
        return authService.authenticateUser(user);
    }

}
