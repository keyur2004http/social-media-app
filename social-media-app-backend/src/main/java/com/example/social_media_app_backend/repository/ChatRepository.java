package com.example.social_media_app_backend.repository;



import com.example.social_media_app_backend.entity.ChatMessage;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface ChatRepository extends MongoRepository<ChatMessage, String> {
}