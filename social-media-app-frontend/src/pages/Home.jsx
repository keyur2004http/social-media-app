import { useEffect, useState } from "react";
import {
  getPosts,
} from "../services/api";
import PostCard from "../components/PostCard";

const Home = () => {
  const [posts, setPosts] = useState([]);
  const fetchPosts = async () => {
    try {
      const response = await getPosts();
      setPosts(response);
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <div className="min-h-screen pb-12">
      <div className="mx-auto  max-w-2xl px-4 py-8">
        <header className="mb-10 flex items-center justify-between rounded-3xl bg-white border border-blue-100 px-6 py-5 shadow-sm">

          <div>
            <h1 className="text-3xl font-bold text-gray-800">
              Home Feed
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              Discover posts from your community
            </p>
          </div>

          <a
            href="/createPost"
            className="no-underline rounded-2xl bg-blue-500 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-600"
          >
            + Create Post
          </a>

        </header>

        <div className="space-y-6">
          {posts.length > 0 ? (
            posts.map((post) => (

              <PostCard
                key={post.id}
                post={post}
                fetchPosts={fetchPosts}
              />

            ))
          ) : (
            <div className="rounded-3xl border border-blue-500 bg-white p-10 text-center shadow-sm">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-2xl">
                📷
              </div>
              <h2 className="mt-5 text-lg font-semibold text-gray-800">
                No Posts Yet
              </h2>
              <p className="mt-2 text-sm text-gray-500">
                Be the first person to share something.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;