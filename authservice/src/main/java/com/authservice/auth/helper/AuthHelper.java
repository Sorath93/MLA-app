package com.authservice.auth.helper;

import com.authservice.auth.exceptions.InvalidCredentialsException;
import com.authservice.auth.model.User;
import com.authservice.auth.repository.UserRepository;
import org.springframework.stereotype.Component;
import java.time.LocalDateTime;

@Component
public class AuthHelper {

    private static final int MAX_FAILED_ATTEMPTS = 2;
    private static final int LOCKOUT_DURATION_MINUTES = 1;

    public boolean isPasswordValid(String password) {
        return password.length() >= 8 &&
            password.matches(".*\\d.*") && // Check for a digit
            password.matches(
                ".*[!@#$%^&*()_+\\-=\\[\\]{};':\"\\\\|,.<>\\/?].*"); // Check for a special character
    }

    public boolean isAccountLocked(User user) {
        return user.getLockoutTime() != null && user.getLockoutTime().isAfter(LocalDateTime.now());
    }

    public int getRemainingLoginAttempts(String username, UserRepository userRepository) {
        User existingUser = userRepository.findByUsername(username);
        if (existingUser == null) {
            throw new InvalidCredentialsException("Invalid username or password");
        }

        if (isAccountLocked(existingUser)) {
            return 0; // Account is locked, so no remaining attempts
        }

        return MAX_FAILED_ATTEMPTS - existingUser.getFailedAttempts();
    }

    public void handleFailedLoginAttempt(User user, UserRepository userRepository) {
        user.setFailedAttempts(user.getFailedAttempts() + 1);

        if (user.getFailedAttempts() >= MAX_FAILED_ATTEMPTS) {
            user.setLockoutTime(LocalDateTime.now().plusMinutes(LOCKOUT_DURATION_MINUTES));
        }

        userRepository.save(user);
    }
}
