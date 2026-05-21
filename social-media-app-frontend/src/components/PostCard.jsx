import { useState } from "react";

import {
  likePost,
  addComment
} from "../services/api";

const PostCard = ({
  post,
  fetchPosts
}) => {
  const [comment, setComment] =useState("");
  const handleLike = async ()=>{
    await likePost(
      post.id,
      localStorage.getItem(
        "username"
      )
    );
    fetchPosts();
  };
  const handleComment = async ()=>{

  await addComment(
    post.id,
    {
      userId:
        localStorage.getItem(
          "userId"
        ),

      username:
        localStorage.getItem(
          "username"
        ),

      text: comment
    }
  );
  setComment("");
};
return (
  <div className="overflow-hidden rounded-3xl border border-black-500 bg-white">

  <div className="flex items-center justify-between px-5 py-4">

    <div className="flex items-center">

      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-500 text-sm font-bold uppercase text-white">
        {post.username?.charAt(0)}
      </div>

      <div className="ml-3">

        <h3 className="text-sm font-semibold text-gray-800">
          {post.username}
        </h3>

        <p className="text-xs text-gray-400">
          Shared a new post
        </p>

      </div>

    </div>

  </div>

  <div className="px-5 pb-4">

    <p className="text-sm leading-relaxed text-gray-700">
      {post.content}
    </p>

    {post.image && (

      <img
        src={post.image}
        alt="post"
        className="
          mt-4
          w-full
          rounded-2xl
          border
          border-blue-100
          object-cover
          max-h-[500px]
        "
      />

    )}

  </div>

  <div className="flex items-center border-t border-blue-100 px-5 py-3">

  </div>
  {post.comments?.length > 0 && (

      <div className="mt-4 space-y-3">

        {post.comments.map((c, index) => (

          <div
            key={index}
            className="
              rounded-2xl
              mb-5
              border
              border-blue-100
              bg-white
              px-4
              py-3
            "
          >

            <p className="text-xs font-semibold text-blue-600">
              {c.username}
            </p>

            <p className="mt-1 text-sm text-gray-700">
              {c.text}
            </p>

          </div>

        ))}

      </div>

    )}
    <button
      onClick={handleLike}
      className="
        flex
        items-center
        space-x-2
        rounded-xl
        bg-blue-50
        px-4
        py-2
        text-sm
        font-medium
        text-blue-600
        transition
        hover:bg-blue-100
      "
    >

      <span>👍 Like</span>

      <span className="
        rounded-full
        bg-white
        px-2
        py-0.5
        text-xs
        font-semibold
        text-blue-600
        border
        border-blue-100
      ">
        {post.likes?.length}
      </span>

    </button>

  <div className="border-t border-blue-100 bg-blue-50/30 px-5 py-4 mt-5">

    <div className="flex items-center space-x-3">

      <input
        type="text"
        placeholder="Write a comment..."
        value={comment}
        onChange={(e) =>
          setComment(e.target.value)
        }
        className="
          flex-1
          rounded-xl
          border
          border-blue-100
          bg-white
          px-4
          py-3
          text-sm
          text-gray-700
          outline-none
          focus:border-blue-400
        "
      />

      <button
        onClick={handleComment}
        className="
          rounded-xl
          bg-blue-500
          px-5
          py-3
          text-sm
          font-semibold
          text-white
          transition
          hover:bg-blue-600
        "
      >
        Post
      </button>

    </div>
    
  </div>

</div>
);
};

export default PostCard;