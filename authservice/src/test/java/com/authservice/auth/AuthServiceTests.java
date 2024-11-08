package com.authservice.auth;


import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import com.authservice.auth.model.User;
import com.authservice.auth.repository.UserRepository;
import com.authservice.auth.service.AuthService;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.springframework.boot.test.context.SpringBootTest;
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
        public void shouldReturnBadRequestWhenInvalidPasswordProvided() {
            User user = new User();
            user.setUsername("testuser");
            user.setPassword("test12"); // Invalid password (too short)

            when(userRepository.existsByUsername(user.getUsername())).thenReturn(false);

            ResponseEntity<?> response = authService.registerUser(user);

            assertEquals(ResponseEntity.badRequest().body("Password must be at least 8 characters long, contain a number, and a special character."),
                response
            );
            verify(userRepository, never()).save(any(User.class)); // Ensure save was never called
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


}
