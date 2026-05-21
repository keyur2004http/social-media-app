package com.example.social_media_app_backend.entity;
import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.util.ArrayList;
import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
@Document(collection = "posts")
public class Post {

    @Id
    private String id;

    private String userId;

    private String username;

    private String content;

    private List<String> likes = new ArrayList<>();

    private List<Comment> comments = new ArrayList<>();
}