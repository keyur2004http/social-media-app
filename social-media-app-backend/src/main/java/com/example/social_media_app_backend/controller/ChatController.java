package com.example.social_media_app_backend.controller;
import com.example.social_media_app_backend.entity.ChatMessage;
import com.example.social_media_app_backend.repository.ChatRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.SendTo;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ResponseBody;

import java.util.List;

@Controller
@CrossOrigin("*")

public class ChatController {
    @Autowired
    ChatRepository chatRepository;

    @MessageMapping("/sendMessage")
    @SendTo("/topic/messages")
    public ChatMessage sendMessage(
            ChatMessage message) {
        chatRepository.save(message);
        return message;
    }

    @GetMapping("/messages")
    @ResponseBody
    public List<ChatMessage> getMessages(){
        return chatRepository.findAll();
    }
}