package com.authservice.auth;


import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;
import static org.springframework.mock.http.server.reactive.MockServerHttpRequest.post;
import static org.springframework.test.web.client.match.MockRestRequestMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.authservice.auth.controller.AuthController;
import com.authservice.auth.model.User;
import com.authservice.auth.repository.UserRepository;
import com.authservice.auth.service.UserService;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.test.web.servlet.MockMvc;

@SpringBootTest
public class AuthControllerTests {

    @InjectMocks
    private AuthController authController;

    @Mock
    private UserRepository userRepository;

    @Mock
    private PasswordEncoder passwordEncoder;

    @Nested
    class RegisterUser {

        @Test
        public void shouldReturnBadRequestWhenInvalidPasswordProvided() {
            // Given
            User user = new User();
            user.setUsername("testuser");
            user.setPassword("test12"); // Invalid password

            when(userRepository.existsByUsername(user.getUsername())).thenReturn(false);

            // When
            ResponseEntity<?> response = authController.registerUser(user);

            // Then
            assertEquals(ResponseEntity.badRequest().body("Password must be at least 8 characters long, contain a number, and a special character."), response);
            verify(userRepository, never()).save(any(User.class)); // save is never called
        }

        @Test
        public void shouldReturnOKWhenValidPasswordProvided() {
            // Given
            User user = new User();
            user.setUsername("testuser");
            user.setPassword("Password1234!"); // valid password

            when(userRepository.existsByUsername(user.getUsername())).thenReturn(false);

            // When
            ResponseEntity<?> response = authController.registerUser(user);

            // Then
            assertEquals(ResponseEntity.ok().body("User registered successfully!"), response);
            verify(userRepository).save(any(User.class)); // save is called
        }
    }


}
