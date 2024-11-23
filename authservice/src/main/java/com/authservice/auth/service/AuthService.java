package com.authservice.auth.service;

import com.authservice.auth.exceptions.DuplicateUserException;
import com.authservice.auth.exceptions.InvalidCredentialsException;
import com.authservice.auth.model.User;
import com.authservice.auth.repository.UserRepository;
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


    public ResponseEntity<?> registerUser(User user) {
        if (userRepository.existsByUsername(user.getUsername())) {
            throw new DuplicateUserException("User already exists - please log in");
        }

        if (!isPasswordValid(user.getPassword())) {
            throw new InvalidCredentialsException("Password must be at least 8 characters long, contain a number, and a special character.");
        }

        user.setPassword(passwordEncoder.encode(user.getPassword()));
        userRepository.save(user);
        return ResponseEntity.ok("User registered successfully!");
    }

    public ResponseEntity<?> authenticateUser(@RequestBody User user) {
        User existingUser = userRepository.findByUsername(user.getUsername());

        if (existingUser != null && passwordEncoder.matches(user.getPassword(), existingUser.getPassword())) {
            return ResponseEntity.ok("User authenticated");
        } else {
            throw new InvalidCredentialsException("Invalid username or password");
        }
    }


    private boolean isPasswordValid(String password) {
        return password.length() >= 8 &&
            password.matches(".*\\d.*") && // Check for a digit
            password.matches(".*[!@#$%^&*()_+\\-=\\[\\]{};':\"\\\\|,.<>\\/?].*"); // Check for a special character
    }
}


