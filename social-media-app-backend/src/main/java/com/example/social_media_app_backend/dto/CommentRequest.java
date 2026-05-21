package com.example.social_media_app_backend.dto;
import lombok.Data;

@Data
public class CommentRequest {

    private String username;

    private String text;
}