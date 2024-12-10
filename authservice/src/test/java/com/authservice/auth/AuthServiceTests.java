package com.authservice.auth;


import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import com.authservice.auth.exceptions.DuplicateUserException;
import com.authservice.auth.exceptions.InvalidCredentialsException;
import com.authservice.auth.exceptions.InvalidRegisterCredentialsException;
import com.authservice.auth.model.User;
import com.authservice.auth.repository.UserRepository;
import com.authservice.auth.helper.AuthHelper;
import com.authservice.auth.service.AuthService;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;

@SpringBootTest
public class AuthServiceTests {

    @Mock
    private UserRepository userRepository;

    @Mock
    private PasswordEncoder passwordEncoder;

    @InjectMocks
    private AuthService authService;

    @Mock
    private AuthHelper authHelper;

    @Nested
    class RegisterUser {

        @Test
        public void shouldReturnExceptionWhenInvalidPasswordProvided() {
            User user = new User();
            user.setUsername("testuser");
            user.setPassword("test12"); // Invalid password (too short)

            when(userRepository.existsByUsername(user.getUsername())).thenReturn(false);
            when(authHelper.isPasswordValid(user.getPassword())).thenReturn(false);

            final InvalidRegisterCredentialsException expectedException = new InvalidRegisterCredentialsException(
                "Password must be at least 8 characters long, contain a number, and a special character.");

            final InvalidRegisterCredentialsException result = assertThrows(
                expectedException.getClass(), () -> authService.registerUser(user));

            assertEquals(expectedException.getMessage(), result.getMessage());

            verify(userRepository, never()).save(any(User.class)); // Ensure save was never called
        }

        @Test
        public void shouldReturnExceptionWhenUserAlreadyExists() {
            User user = new User();
            user.setUsername("testuser");
            user.setPassword("test123");

            when(userRepository.existsByUsername(user.getUsername())).thenReturn(true);

            final DuplicateUserException expectedException = new DuplicateUserException(
                "User already exists - please log in");

            final DuplicateUserException result = assertThrows(
                expectedException.getClass(), () -> authService.registerUser(user));

            assertEquals(expectedException.getMessage(), result.getMessage());

            verify(userRepository, never()).save(any(User.class)); // Ensure save is never called
        }

        @Test
        public void shouldReturnOKWhenValidPasswordProvided() {
            User user = new User();
            user.setUsername("testuser");
            user.setPassword("Password1234!"); // valid password

            when(userRepository.existsByUsername(user.getUsername())).thenReturn(false);
            when(authHelper.isPasswordValid(user.getPassword())).thenReturn(true);

            ResponseEntity<?> response = authService.registerUser(user);

            assertEquals(ResponseEntity.ok().body("User registered successfully!"), response);
            verify(userRepository).save(any(User.class)); // save is called
        }
    }

    @Nested
    class AuthenticateUser {

        @Test
        public void shouldAuthenticateUserSuccessfully() {
            // Arrange
            User user = new User();
            user.setUsername("testuser");
            user.setPassword("plaintextPassword");

            User existingUser = new User();
            existingUser.setUsername("testuser");
            existingUser.setPassword("hashedPassword"); // Simulating the hashed password
            existingUser.setFailedAttempts(0);

            when(userRepository.findByUsername(user.getUsername())).thenReturn(existingUser);
            when(authHelper.isAccountLocked(existingUser)).thenReturn(false);
            when(passwordEncoder.matches(user.getPassword(), existingUser.getPassword())).thenReturn(true);

            // Act
            ResponseEntity<?> response = authService.authenticateUser(user);

            // Assert
            assertEquals(HttpStatus.OK, response.getStatusCode());
            assertEquals("User authenticated", response.getBody());
            verify(userRepository).save(existingUser); // Ensure failedAttempts were reset to 0
            assertEquals(0, existingUser.getFailedAttempts());
        }

        @Test
        public void shouldThrowExceptionForLockedAccount() {
            // Arrange
            User user = new User();
            user.setUsername("lockedUser");
            user.setPassword("plaintextPassword");

            User existingUser = new User();
            existingUser.setUsername("lockedUser");
            existingUser.setPassword("hashedPassword");

            when(userRepository.findByUsername(user.getUsername())).thenReturn(existingUser);
            when(authHelper.isAccountLocked(existingUser)).thenReturn(true);

            // Act & Assert
            InvalidCredentialsException exception = assertThrows(
                InvalidCredentialsException.class,
                () -> authService.authenticateUser(user)
            );

            assertEquals("Your account is locked. Please try again later.", exception.getMessage());
            verify(userRepository, never()).save(any(User.class)); // Ensure no changes were saved
        }

        @Test
        public void shouldThrowExceptionForInvalidCredentials() {
            // Arrange
            User user = new User();
            user.setUsername("testuser");
            user.setPassword("wrongPassword");

            User existingUser = new User();
            existingUser.setUsername("testuser");
            existingUser.setPassword("hashedPassword");

            when(userRepository.findByUsername(user.getUsername())).thenReturn(existingUser);
            when(authHelper.isAccountLocked(existingUser)).thenReturn(false);
            when(passwordEncoder.matches(user.getPassword(), existingUser.getPassword())).thenReturn(false);
            when(authHelper.getRemainingLoginAttempts(user.getUsername(), userRepository)).thenReturn(2);

            // Act & Assert
            InvalidCredentialsException exception = assertThrows(
                InvalidCredentialsException.class,
                () -> authService.authenticateUser(user)
            );

            assertEquals("Invalid username or password. You have 2 attempts remaining", exception.getMessage());
            verify(authHelper).handleFailedLoginAttempt(existingUser, userRepository); // Ensure failed login was handled
        }
    }

}