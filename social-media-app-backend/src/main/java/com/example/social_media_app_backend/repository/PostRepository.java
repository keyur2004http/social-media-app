package com.example.social_media_app_backend.repository;


import com.example.social_media_app_backend.entity.Post;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface PostRepository extends MongoRepository<Post, String> {
}