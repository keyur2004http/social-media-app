import axios from "axios";

const BASE_URL = "http://localhost:8080";

export const registerUser = async (
  username,
  email,
  password
) => {

  const response = await axios.post(
    `${BASE_URL}/api/auth/register`,
    {
      username,
      email,
      password
    }
  );

  return response.data;
};

export const loginUser = async (
  email,
  password
) => {

  const response = await axios.post(
    `${BASE_URL}/api/auth/login`,
    {
      email,
      password
    }
  );

  return response.data;
};

export const getAllUsers = async ()=>{

  const response =
      await axios.get(
        `${BASE_URL}/api/users/getAll`
      );

  return response.data;
};

export const getPosts = async ()=>{

  const response =
      await axios.get(
        `${BASE_URL}/api/posts`
      );

  return response.data;
};
export const likePost = async (postId, username) => {
  const response = await axios.put(
    `${BASE_URL}/api/posts/like/${postId}`,
    null, 
    {
      params: { username }
    }
  );

  return response.data;
};

export const addComment =
  async (postId, commentData)=>{

  const response =
      await axios.put(
        `${BASE_URL}/api/posts/comment/${postId}`,
        commentData
      );

  return response.data;
};

export const createPost = async (postData) => {
  const response = await axios.post(
    `${BASE_URL}/api/posts/create`,
    {
      username: postData.username,
      content: postData.content
    }
  );

  return response.data;
};

export const getMessages =
  async ()=>{

  const response =
      await axios.get(
        `${BASE_URL}/messages`
      );

  return response.data;
};