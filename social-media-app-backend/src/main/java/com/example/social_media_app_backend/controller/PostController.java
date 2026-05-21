package com.example.social_media_app_backend.controller;
import com.example.social_media_app_backend.dto.CommentRequest;
import com.example.social_media_app_backend.entity.Post;
import com.example.social_media_app_backend.service.PostService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/posts")
@RequiredArgsConstructor
@CrossOrigin("*")
public class PostController {

    private final PostService postService;

    @PostMapping("/create")
    public Post createPost(
            @RequestBody Post post
    ) {

        return postService.createPost(post);
    }

    @GetMapping
    public List<Post> getAllPosts() {

        return postService.getAllPosts();
    }

    @PutMapping("/like/{postId}")
    public Post likePost(
            @PathVariable String postId,
            @RequestParam String username
    ) {

        return postService.likePost(postId, username);
    }

    @PutMapping("/comment/{postId}")
    public Post commentPost(@PathVariable String postId,
                            @RequestBody CommentRequest request) {

        return postService.addComment(postId, request);
    }
}