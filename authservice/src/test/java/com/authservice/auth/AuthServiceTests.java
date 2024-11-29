package com.authservice.auth;


import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.times;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import com.authservice.auth.exceptions.DuplicateUserException;
import com.authservice.auth.exceptions.InvalidCredentialsException;
import com.authservice.auth.exceptions.InvalidRegisterCredentialsException;
import com.authservice.auth.model.User;
import com.authservice.auth.repository.UserRepository;
import com.authservice.auth.service.AuthService;
import org.junit.jupiter.api.Assertions;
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

    @Nested
    class RegisterUser {

        @Test
        public void shouldReturnExceptionWhenInvalidPasswordProvided() {
            User user = new User();
            user.setUsername("testuser");
            user.setPassword("test12"); // Invalid password (too short)

            when(userRepository.existsByUsername(user.getUsername())).thenReturn(false);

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

            ResponseEntity<?> response = authService.registerUser(user);

            assertEquals(ResponseEntity.ok().body("User registered successfully!"), response);
            verify(userRepository).save(any(User.class)); // save is called
        }
    }

    @Nested
    class AuthenticateUser {

        @Test
        void shouldThrowInvalidCredentialsExceptionWhenPasswordIsIncorrect() {

            User validUser = new User();
            validUser.setUsername("testuser");
            validUser.setPassword("encodedPassword");
            validUser.setFailedAttempts(0);
            // Arrange
            when(userRepository.findByUsername("testuser")).thenReturn(validUser);
            when(passwordEncoder.matches("wrongPassword", "encodedPassword")).thenReturn(false);

            // Act & Assert
            InvalidCredentialsException exception = assertThrows(InvalidCredentialsException.class, () -> {
                authService.authenticateUser(validUser);
            });

            assertEquals("Invalid username or password. You have 2 attempts remaining", exception.getMessage());
            verify(userRepository, times(1)).save(validUser); // Verify that failed attempts were incremented
        }


        @Test
        public void shouldReturnOKAndAuthenticateUserWhenValidUsernameAndPasswordProvided() throws Exception {
            User user = new User();
            user.setUsername("testuser");
            user.setPassword("test12");

            User existingUser = new User();
            existingUser.setUsername("testuser");
            existingUser.setPassword("test12");
            when(userRepository.findByUsername(user.getUsername())).thenReturn(existingUser);

            when(passwordEncoder.matches(user.getPassword(), existingUser.getPassword())).thenReturn(true);

            ResponseEntity<?> response = authService.authenticateUser(user);

            assertEquals(HttpStatus.OK, response.getStatusCode());
            assertEquals("User authenticated", response.getBody());
        }


    }


}
