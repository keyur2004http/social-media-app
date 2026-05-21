import React, { useState } from 'react';
import { createPost } from '../services/api';
import { useNavigate } from 'react-router-dom';

const CreatePost = ({ fetchPosts }) => {
  const [content, setContent] = useState("");
  const navigation =useNavigate();
  const handlePostSubmit = async (e) => {
    e.preventDefault();
    if (!content.trim()) return;
    try {
      await createPost({
        username: localStorage.getItem("username") || "Anonymous",
        content: content
      });
      setContent("");
      alert("Post Created Successfullly");
      navigation("/home")
      fetchPosts(); 
    } catch (error) {
      console.error("Error creating post:", error);
    }
  };

  return (
  <div className="mb-8 rounded-3xl mt-10 border border-blue-100 bg-white p-10 shadow-sm">

    <form
      onSubmit={handlePostSubmit}
      className="space-y-4"
    >
      <div className="flex items-center space-x-3">

        <div className="flex h-11 w-11  items-center justify-center rounded-full bg-blue-500 text-sm font-bold uppercase text-white">
          {localStorage
            .getItem("username")
            ?.charAt(0)}
        </div>

        <div>
          <h3 className="text-sm font-semibold text-gray-800">
            {localStorage.getItem("username")}
          </h3>
          <p className="text-xs text-gray-400">
            Share something with everyone
          </p>
        </div>
      </div>

      <textarea
        value={content}
        onChange={(e) =>
          setContent(e.target.value)
        }
        placeholder="What's on your mind?"
        rows="4"
        className="w-full resize-none rounded-2xl border border-blue-100 bg-blue-50/30 p-4 text-sm text-gray-700 placeholder-gray-400 outline-none focus:border-blue-400
        "
      />

      <div className="flex items-center justify-between border-t border-blue-100 pt-4">
        <p className="text-xs text-gray-400">
          Express your thoughts ✨
        </p>
        <button
          type="submit"
          className="rounded-2xl bg-blue-500 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-600
          "
        >
          Share Post
        </button>
      </div>
    </form>
  </div>
);
};
export default CreatePost;