package org.example.simpleservicebackend.app.controller;

import jakarta.validation.Valid;
import org.example.simpleservicebackend.app.dto.AuthRequest;
import org.example.simpleservicebackend.app.dto.AuthResponse;
import org.example.simpleservicebackend.app.dto.RefreshTokenRequest;
import org.example.simpleservicebackend.app.dto.UserProfileResponse;
import org.example.simpleservicebackend.app.model.User;
import org.example.simpleservicebackend.app.security.CustomUserDetailsService;
import org.example.simpleservicebackend.app.security.JwtService;
import org.example.simpleservicebackend.app.service.RefreshTokenService;
import org.example.simpleservicebackend.app.service.UserService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/auth")
public class AuthController {

    private final UserService userService;
    private final CustomUserDetailsService userDetailsService;
    private final JwtService jwtService;
    private final RefreshTokenService refreshTokenService;

    public AuthController(
            UserService userService,
            CustomUserDetailsService userDetailsService,
            JwtService jwtService,
            RefreshTokenService refreshTokenService
    ) {
        this.userService = userService;
        this.userDetailsService = userDetailsService;
        this.jwtService = jwtService;
        this.refreshTokenService = refreshTokenService;
    }

    @PostMapping("/register")
    public ResponseEntity<AuthResponse> register(@Valid @RequestBody AuthRequest request) {
        User user = userService.register(request.email(), request.password());
        UserDetails userDetails = userDetailsService.loadUserByUsername(user.getEmail());
        AuthResponse response = buildAuthResponse(userDetails, "User registered successfully");

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(response);
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@Valid @RequestBody AuthRequest request) {
        User user = userService.findByEmail(request.email())
                .orElseThrow(() -> new IllegalArgumentException("User not found"));

        if (!userService.isPasswordValid(user, request.password())) {
            throw new IllegalArgumentException("Invalid email or password");
        }

        UserDetails userDetails = userDetailsService.loadUserByUsername(user.getEmail());
        return ResponseEntity.ok(buildAuthResponse(userDetails, "Login successful"));
    }

    @PostMapping("/refresh")
    public ResponseEntity<AuthResponse> refresh(@Valid @RequestBody RefreshTokenRequest request) {
        String email = jwtService.extractUsername(request.refreshToken());
        UserDetails userDetails = userDetailsService.loadUserByUsername(email);

        if (!jwtService.isTokenValid(request.refreshToken(), userDetails, "refresh")) {
            throw new IllegalArgumentException("Refresh token is invalid or expired");
        }

        refreshTokenService.validateRefreshToken(email, request.refreshToken());
        return ResponseEntity.ok(buildAuthResponse(userDetails, "Token refreshed"));
    }

    @PostMapping("/logout")
    public ResponseEntity<AuthResponse> logout(
            @AuthenticationPrincipal UserDetails userDetails,
            @RequestHeader(value = "Authorization", required = false) String authorizationHeader
    ) {
        if (authorizationHeader != null && authorizationHeader.startsWith("Bearer ")) {
            refreshTokenService.blacklistAccessToken(authorizationHeader.substring(7));
        }

        refreshTokenService.revokeRefreshToken(userDetails.getUsername());
        return ResponseEntity.ok(new AuthResponse(userDetails.getUsername(), null, null, "Logout successful"));
    }

    @GetMapping("/me")
    public ResponseEntity<UserProfileResponse> me(@AuthenticationPrincipal UserDetails userDetails) {
        return ResponseEntity.ok(new UserProfileResponse(userDetails.getUsername()));
    }

    private AuthResponse buildAuthResponse(UserDetails userDetails, String message) {
        String accessToken = jwtService.generateAccessToken(userDetails);
        String refreshToken = jwtService.generateRefreshToken(userDetails);
        refreshTokenService.storeRefreshToken(userDetails.getUsername(), refreshToken);

        return new AuthResponse(userDetails.getUsername(), accessToken, refreshToken, message);
    }
}
