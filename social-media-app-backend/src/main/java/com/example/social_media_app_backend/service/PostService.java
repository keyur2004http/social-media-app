package com.example.social_media_app_backend.service;


import com.example.social_media_app_backend.dto.CommentRequest;
import com.example.social_media_app_backend.entity.Comment;
import com.example.social_media_app_backend.entity.Post;
import com.example.social_media_app_backend.repository.PostRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class PostService {

    private final PostRepository postRepository;

    // Create Post
    public Post createPost(Post post) {

        return postRepository.save(post);
    }

    // Get All Posts
    public List<Post> getAllPosts() {

        return postRepository.findAll();
    }

    // Like Post
    public Post likePost(String postId, String username) {

        Post post = postRepository.findById(postId)
                .orElseThrow(() ->
                        new RuntimeException("Post not found"));

        if (!post.getLikes().contains(username)) {
            post.getLikes().add(username);
        }

        return postRepository.save(post);
    }

    // Comment Post
    public Post addComment(
            String postId,
            CommentRequest request
    ) {

        Post post = postRepository.findById(postId)
                .orElseThrow(() ->
                        new RuntimeException("Post not found"));

        Comment comment = Comment.builder()
                .username(request.getUsername())
                .text(request.getText())
                .build();

        post.getComments().add(comment);

        return postRepository.save(post);
    }
}
