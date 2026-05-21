package com.example.social_media_app_backend.entity;
import lombok.*;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class Comment {

    private String userId;

    private String username;

    private String text;
}