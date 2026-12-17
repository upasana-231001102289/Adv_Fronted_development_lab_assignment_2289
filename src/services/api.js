import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000"
});

// Get all blogs
export const getBlogs = () => {
  return API.get("/blogs");
};

// Get a single blog
export const getBlogById = (id) => {
  return API.get(`/blogs/${id}`);
};

// Add a new blog
export const createBlog = (blogData) => {
  return API.post("/blogs", blogData);
};

// Update an existing blog
export const updateBlog = (id, blogData) => {
  return API.put(`/blogs/${id}`, blogData);
};

// Delete a blog
export const deleteBlog = (id) => {
  return API.delete(`/blogs/${id}`);
};

export default API;