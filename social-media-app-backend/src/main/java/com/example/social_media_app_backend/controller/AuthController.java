package com.example.social_media_app_backend.controller;
import com.example.social_media_app_backend.dto.AuthResponse;
import com.example.social_media_app_backend.entity.User;
import com.example.social_media_app_backend.service.AuthService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
@CrossOrigin("*")
public class AuthController {

    private final AuthService authService;

    @PostMapping("/register")
    public String register(@RequestBody User user) {
        return authService.register(user);
    }

    @PostMapping("/login")
    public AuthResponse login(@RequestBody User user) {
        return authService.login(user);
    }
}