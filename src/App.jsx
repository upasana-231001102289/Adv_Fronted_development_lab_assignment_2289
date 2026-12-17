import React, { useEffect, useMemo, useState } from "react";

import {
  getBlogs,
  createBlog,
  updateBlog,
  deleteBlog
} from "./services/api";

import BlogCard from "./components/BlogCard";
import BlogForm from "./components/BlogForm";
import BlogDetails from "./components/BlogDetails";

import "./App.css";

function App() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingBlog, setEditingBlog] = useState(null);
  const [selectedBlog, setSelectedBlog] = useState(null);

  // Fetch all blogs from JSON Server
  const fetchBlogs = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getBlogs();

      setBlogs(response.data);
    } catch (err) {
      setError(
        "Unable to load blogs. Please check whether JSON Server is running."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  // Add or update blog
  const handleSubmit = async (formData) => {
    try {
      setError("");

      const blogData = {
        ...formData,
        createdAt: editingBlog
          ? editingBlog.createdAt
          : new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };

      if (editingBlog) {
        await updateBlog(editingBlog.id, blogData);
      } else {
        await createBlog(blogData);
      }

      setShowForm(false);
      setEditingBlog(null);

      await fetchBlogs();
    } catch (err) {
      setError("Unable to save blog. Please try again.");
    }
  };

  // Delete blog
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this blog?"
    );

    if (!confirmDelete) return;

    try {
      setError("");

      await deleteBlog(id);

      if (selectedBlog?.id === id) {
        setSelectedBlog(null);
      }

      await fetchBlogs();
    } catch (err) {
      setError("Unable to delete blog. Please try again.");
    }
  };

  // Open edit form
  const handleEdit = (blog) => {
    setEditingBlog(blog);
    setShowForm(true);
  };

  // Search blogs by title, content, author or category
  const filteredBlogs = useMemo(() => {
    const keyword = search.toLowerCase().trim();

    if (!keyword) return blogs;

    return blogs.filter((blog) => {
      return (
        blog.title.toLowerCase().includes(keyword) ||
        blog.content.toLowerCase().includes(keyword) ||
        blog.author.toLowerCase().includes(keyword) ||
        blog.category.toLowerCase().includes(keyword)
      );
    });
  }, [blogs, search]);

  const openCreateForm = () => {
    setEditingBlog(null);
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingBlog(null);
  };

  return (
    <div className="app-container">

      {/* Navigation */}
      <header className="navbar">
        <a href="#" className="brand">
          <span className="brand-icon">B</span>
          <span>Blog<span className="brand-highlight">Space</span></span>
        </a>

        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#blogs">Explore Blogs</a>
          <a href="#about">About</a>
        </nav>

        <button className="nav-create-btn" onClick={openCreateForm}>
          + Write a Blog
        </button>
      </header>

      {/* Hero Section */}
      <section className="hero-section" id="home">
        <div className="hero-content">
          <span className="hero-tag">YOUR STORIES MATTER</span>

          <h1>
            Ideas worth sharing.
            <br />
            <span>Stories worth reading.</span>
          </h1>

          <p>
            A space to express your thoughts, share your experiences,
            and discover inspiring stories from different perspectives.
          </p>

          <button className="hero-button" onClick={openCreateForm}>
            Start Writing <span>→</span>
          </button>
        </div>

        <div className="hero-decoration">
          <div className="hero-circle">
            <span>✍</span>
          </div>
          <div className="hero-note">Write. Share. Inspire.</div>
        </div>
      </section>

      {/* Main Content */}
      <main className="main-section" id="blogs">

        <div className="section-header">
          <div>
            <span className="section-eyebrow">DISCOVER & EXPLORE</span>
            <h2>Latest Stories</h2>
            <p>Explore thoughts, ideas and experiences from our writers.</p>
          </div>

          <div className="blog-total">
            <strong>{blogs.length}</strong>
            <span>Total Blogs</span>
          </div>
        </div>

        {/* Search */}
        <div className="search-container">
          <span className="search-icon">⌕</span>

          <input
            type="text"
            placeholder="Search blogs by title, author, category or keyword..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          {search && (
            <button
              className="clear-search"
              onClick={() => setSearch("")}
            >
              ×
            </button>
          )}
        </div>

        {/* API Error */}
        {error && (
          <div className="error-message">
            <span>⚠</span>
            {error}
            <button onClick={fetchBlogs}>Retry</button>
          </div>
        )}

        {/* Loading */}
        {loading ? (
          <div className="loading-container">
            <div className="loader"></div>
            <p>Loading amazing stories...</p>
          </div>
        ) : filteredBlogs.length > 0 ? (
          <div className="blog-grid">
            {filteredBlogs.map((blog) => (
              <BlogCard
                key={blog.id}
                blog={blog}
                onEdit={handleEdit}
                onDelete={handleDelete}
                onView={setSelectedBlog}
              />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-icon">✎</div>

            <h3>
              {search ? "No matching blogs found" : "No blogs available yet"}
            </h3>

            <p>
              {search
                ? "Try searching with a different keyword."
                : "Be the first to share your story with the community."}
            </p>

            {!search && (
              <button className="hero-button" onClick={openCreateForm}>
                Create Your First Blog
              </button>
            )}
          </div>
        )}
      </main>

      {/* About Section */}
      <section className="about-section" id="about">
        <span className="section-eyebrow">ABOUT BLOGSPACE</span>
        <h2>Every voice has a story.</h2>
        <p>
          BlogSpace is a simple platform where writers can create,
          manage and share their ideas. Discover new perspectives
          and express yourself through words.
        </p>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="brand footer-brand">
          <span className="brand-icon">B</span>
          <span>Blog<span className="brand-highlight">Space</span></span>
        </div>

        <p>© 2026 BlogSpace. All rights reserved.</p>

        <span>Made with React & ❤️</span>
      </footer>

      {/* Create / Edit Form Modal */}
      {showForm && (
        <div
          className="modal-overlay"
          onClick={closeForm}
        >
          <div
            className="form-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <BlogForm
              editingBlog={editingBlog}
              onSubmit={handleSubmit}
              onCancel={closeForm}
            />
          </div>
        </div>
      )}

      {/* View Blog Modal */}
      {selectedBlog && (
        <BlogDetails
          blog={selectedBlog}
          onClose={() => setSelectedBlog(null)}
        />
      )}

    </div>
  );
}

export default App;