package org.example.simpleservicebackend.app.controller;

import jakarta.validation.Valid;
import org.example.simpleservicebackend.app.dto.AuthRequest;
import org.example.simpleservicebackend.app.dto.AuthResponse;
import org.example.simpleservicebackend.app.model.User;
import org.example.simpleservicebackend.app.service.UserService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/auth")
public class AuthController {

    private final UserService userService;

    public AuthController(UserService userService) {
        this.userService = userService;
    }

    @PostMapping("/register")
    public ResponseEntity<AuthResponse> register(@Valid @RequestBody AuthRequest request) {
        User user = userService.register(request.email(), request.password());
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(new AuthResponse(user.getEmail(), "User registered successfully"));
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@Valid @RequestBody AuthRequest request) {
        User user = userService.findByEmail(request.email())
                .orElseThrow(() -> new IllegalArgumentException("User not found"));

        if (!userService.isPasswordValid(user, request.password())) {
            throw new IllegalArgumentException("Invalid email or password");
        }

        return ResponseEntity.ok(new AuthResponse(user.getEmail(), "Login successful"));
    }
}
