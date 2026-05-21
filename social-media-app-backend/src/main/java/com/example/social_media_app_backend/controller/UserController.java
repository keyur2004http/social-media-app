package com.example.social_media_app_backend.controller;

import com.example.social_media_app_backend.entity.User;
import com.example.social_media_app_backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/users")
@CrossOrigin("*")
public class UserController {
    @Autowired
    UserRepository userRepository;

    @GetMapping("/getAll")
    public List<User> getAll (){
        return userRepository.findAll();
    }
}
