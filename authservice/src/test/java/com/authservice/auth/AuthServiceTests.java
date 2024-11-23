package com.authservice.auth;


import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import com.authservice.auth.exceptions.DuplicateUserException;
import com.authservice.auth.exceptions.InvalidCredentialsException;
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

            final InvalidCredentialsException expectedException = new InvalidCredentialsException(
                "Password must be at least 8 characters long, contain a number, and a special character.");

            final InvalidCredentialsException result = Assertions.assertThrows(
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

            final DuplicateUserException result = Assertions.assertThrows(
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
        public void shouldReturnExceptionWhenInvalidPasswordProvided() {
            User user = new User();
            user.setUsername("testuser");
            user.setPassword("test12"); // Invalid password (too short)

            when(userRepository.findByUsername(user.getUsername())).thenReturn(new User());
            when(passwordEncoder.matches(user.getPassword(), "")).thenReturn(false);
            final InvalidCredentialsException expectedException = new InvalidCredentialsException(
                "Invalid username or password");

            final InvalidCredentialsException result = Assertions.assertThrows(
                expectedException.getClass(), () -> authService.authenticateUser(user));

            assertEquals(expectedException.getMessage(), result.getMessage());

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
