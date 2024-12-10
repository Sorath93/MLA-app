package com.authservice.auth.service;

import com.authservice.auth.exceptions.DuplicateUserException;
import com.authservice.auth.exceptions.InvalidCredentialsException;
import com.authservice.auth.exceptions.InvalidRegisterCredentialsException;
import com.authservice.auth.helper.AuthHelper;
import com.authservice.auth.model.User;
import com.authservice.auth.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private AuthHelper authHelper;

    public ResponseEntity<?> registerUser(User user) {
        if (userRepository.existsByUsername(user.getUsername())) {
            throw new DuplicateUserException("User already exists - please log in");
        }

        if (!authHelper.isPasswordValid(user.getPassword())) {
            throw new InvalidRegisterCredentialsException(
                "Password must be at least 8 characters long, contain a number, and a special character.");
        }

        user.setPassword(passwordEncoder.encode(user.getPassword()));
        userRepository.save(user);
        return ResponseEntity.ok("User registered successfully!");
    }

    public ResponseEntity<?> authenticateUser(User user) {
        User existingUser = userRepository.findByUsername(user.getUsername());
        final int remainingAttempts = authHelper.getRemainingLoginAttempts(user.getUsername(), userRepository);

        if (authHelper.isAccountLocked(existingUser)) {
            throw new InvalidCredentialsException("Your account is locked. Please try again later.");
        }

        if (passwordEncoder.matches(user.getPassword(), existingUser.getPassword())) {
            existingUser.setFailedAttempts(0);
            userRepository.save(existingUser);
            return ResponseEntity.ok("User authenticated");
        } else {
            authHelper.handleFailedLoginAttempt(existingUser, userRepository);
            throw new InvalidCredentialsException(
                String.format("Invalid username or password. You have %s attempts remaining",
                    remainingAttempts));
        }
    }

}


