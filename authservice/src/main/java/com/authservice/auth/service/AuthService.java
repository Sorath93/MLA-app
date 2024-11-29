package com.authservice.auth.service;

import com.authservice.auth.exceptions.DuplicateUserException;
import com.authservice.auth.exceptions.InvalidCredentialsException;
import com.authservice.auth.exceptions.InvalidRegisterCredentialsException;
import com.authservice.auth.model.User;
import com.authservice.auth.repository.UserRepository;
import java.time.LocalDateTime;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.RequestBody;

@Service
public class AuthService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    private static final int MAX_FAILED_ATTEMPTS = 2;
    private static final int LOCKOUT_DURATION_MINUTES = 1;


    public ResponseEntity<?> registerUser(User user) {
        if (userRepository.existsByUsername(user.getUsername())) {
            throw new DuplicateUserException("User already exists - please log in");
        }

        if (!isPasswordValid(user.getPassword())) {
            throw new InvalidRegisterCredentialsException(
                "Password must be at least 8 characters long, contain a number, and a special character.");
        }

        user.setPassword(passwordEncoder.encode(user.getPassword()));
        userRepository.save(user);
        return ResponseEntity.ok("User registered successfully!");
    }


    public ResponseEntity<?> authenticateUser(@RequestBody User user) {
        User existingUser = userRepository.findByUsername(user.getUsername());
        final int remainingAttempts = getRemainingLoginAttempts(user.getUsername());

        if (isAccountLocked(existingUser)) {
            System.out.println(remainingAttempts);
            throw new InvalidCredentialsException("Your account is locked. Please try again later.");
        }

        if (passwordEncoder.matches(user.getPassword(), existingUser.getPassword())) {
            // Reset failed attempts on successful login
            existingUser.setFailedAttempts(0);
            userRepository.save(existingUser);
            return ResponseEntity.ok("User authenticated");
        } else {
            // Increment failed attempts
            existingUser.setFailedAttempts(existingUser.getFailedAttempts() + 1);

            // Lock account if failed attempts exceed the threshold
            if (existingUser.getFailedAttempts() >= MAX_FAILED_ATTEMPTS) {
                existingUser.setLockoutTime(
                    LocalDateTime.now().plusMinutes(LOCKOUT_DURATION_MINUTES));
            }

            userRepository.save(existingUser);

            throw new InvalidCredentialsException(
                String.format("Invalid username or password. You have %s attempts remaining",
                    remainingAttempts));
        }
    }

    public int getRemainingLoginAttempts(String username) {
        User existingUser = userRepository.findByUsername(username);
        if (existingUser == null) {
            throw new InvalidCredentialsException("Invalid username or password");
        }

        if (isAccountLocked(existingUser)) {
            return 0; // Account is locked, so no remaining attempts
        }

        return MAX_FAILED_ATTEMPTS - existingUser.getFailedAttempts();
    }

    private boolean isAccountLocked(User user) {
        return user.getLockoutTime() != null && user.getLockoutTime().isAfter(LocalDateTime.now());
    }


    private boolean isPasswordValid(String password) {
        return password.length() >= 8 &&
            password.matches(".*\\d.*") && // Check for a digit
            password.matches(
                ".*[!@#$%^&*()_+\\-=\\[\\]{};':\"\\\\|,.<>\\/?].*"); // Check for a special character
    }


}


