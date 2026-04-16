package org.example.simpleservicebackend.app.service;

import org.example.simpleservicebackend.app.exception.InvalidTokenException;
import org.example.simpleservicebackend.app.security.JwtService;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.stereotype.Service;

import java.time.Duration;
import java.time.Instant;

@Service
public class RefreshTokenService {

    private static final String REFRESH_PREFIX = "auth:refresh:";
    private static final String BLACKLIST_PREFIX = "auth:blacklist:";

    private final StringRedisTemplate redisTemplate;
    private final JwtService jwtService;
    private final long refreshTokenExpirationMs;

    public RefreshTokenService(
            StringRedisTemplate redisTemplate,
            JwtService jwtService,
            @Value("${jwt.refresh-token-expiration-ms}") long refreshTokenExpirationMs
    ) {
        this.redisTemplate = redisTemplate;
        this.jwtService = jwtService;
        this.refreshTokenExpirationMs = refreshTokenExpirationMs;
    }

    public void storeRefreshToken(String email, String refreshToken) {
        redisTemplate.opsForValue().set(
                refreshKey(email),
                refreshToken,
                Duration.ofMillis(refreshTokenExpirationMs)
        );
    }

    public void validateRefreshToken(String email, String refreshToken) {
        String storedToken = redisTemplate.opsForValue().get(refreshKey(email));

        if (storedToken == null || !storedToken.equals(refreshToken)) {
            throw new InvalidTokenException("Refresh token is invalid or revoked");
        }
    }

    public void revokeRefreshToken(String email) {
        redisTemplate.delete(refreshKey(email));
    }

    public void blacklistAccessToken(String accessToken) {
        Instant expiration = jwtService.extractExpiration(accessToken);
        Duration ttl = Duration.between(Instant.now(), expiration);

        if (!ttl.isNegative() && !ttl.isZero()) {
            redisTemplate.opsForValue().set(blacklistKey(accessToken), "true", ttl);
        }
    }

    public boolean isAccessTokenBlacklisted(String accessToken) {
        return Boolean.TRUE.equals(redisTemplate.hasKey(blacklistKey(accessToken)));
    }

    private String refreshKey(String email) {
        return REFRESH_PREFIX + email;
    }

    private String blacklistKey(String token) {
        return BLACKLIST_PREFIX + token;
    }
}
