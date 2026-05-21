package com.example.social_media_app_backend.service;

import com.example.social_media_app_backend.dto.AuthResponse;
import com.example.social_media_app_backend.entity.User;
import com.example.social_media_app_backend.repository.UserRepository;
import com.example.social_media_app_backend.security.JwtUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.bcrypt.
        BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final JwtUtil jwtUtil;

    private final BCryptPasswordEncoder encoder =
            new BCryptPasswordEncoder();

    // Register
    public String register(User user) {

        user.setPassword(
                encoder.encode(user.getPassword())
        );

        userRepository.save(user);

        return "User Registered";
    }

    // Login
    public AuthResponse login(
            User request
    ){

        User user = userRepository
                .findByEmail(
                        request.getEmail()
                )
                .orElseThrow(() ->
                        new RuntimeException(
                                "User not found"
                        )
                );

        boolean isMatch =
                encoder.matches(
                        request.getPassword(),
                        user.getPassword()
                );

        if(!isMatch){

            throw new RuntimeException(
                    "Invalid Password"
            );
        }

        String token =
                jwtUtil.generateToken(
                        user.getEmail()
                );

        return new AuthResponse(
                token,
                user.getUsername(),
                user.getId()
        );
    }
}