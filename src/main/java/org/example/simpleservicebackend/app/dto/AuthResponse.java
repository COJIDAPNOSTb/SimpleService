package org.example.simpleservicebackend.app.dto;

public record AuthResponse(
        String email,
        String accessToken,
        String refreshToken,
        String message
) {
}
