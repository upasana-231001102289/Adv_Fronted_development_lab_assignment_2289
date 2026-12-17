import React, { useEffect, useState } from "react";

const initialForm = {
  title: "",
  author: "",
  category: "Technology",
  content: "",
  image: "",
  video: ""
};

function BlogForm({ editingBlog, onSubmit, onCancel }) {
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");

  useEffect(() => {
    if (editingBlog) {
      setForm({
        title: editingBlog.title || "",
        author: editingBlog.author || "",
        category: editingBlog.category || "Technology",
        content: editingBlog.content || "",
        image: editingBlog.image || "",
        video: editingBlog.video || ""
      });
    } else {
      setForm(initialForm);
    }

    setError("");
  }, [editingBlog]);

  const wordCount = form.content.trim()
    ? form.content.trim().split(/\s+/).length
    : 0;

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value
    }));

    if (name === "content" && value.trim().split(/\s+/).length > 1000) {
      setError("Blog content cannot exceed 1000 words.");
    } else {
      setError("");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.title.trim() || !form.author.trim() || !form.content.trim()) {
      setError("Please fill in all required fields.");
      return;
    }

    if (wordCount > 1000) {
      setError("Blog content cannot exceed 1000 words.");
      return;
    }

    onSubmit(form);

    setForm(initialForm);
    setError("");
  };

  return (
    <form className="blog-form" onSubmit={handleSubmit}>
      <div className="form-heading">
        <div>
          <span className="section-eyebrow">
            {editingBlog ? "UPDATE ARTICLE" : "CREATE CONTENT"}
          </span>

          <h2>{editingBlog ? "Edit Blog Post" : "Create New Blog"}</h2>
        </div>

        <button
          type="button"
          className="close-btn"
          onClick={onCancel}
          aria-label="Close form"
        >
          ×
        </button>
      </div>

      <div className="form-group">
        <label>Blog Title *</label>

        <input
          type="text"
          name="title"
          placeholder="Enter your blog title"
          value={form.title}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Author Name *</label>

          <input
            type="text"
            name="author"
            placeholder="Enter author name"
            value={form.author}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Category</label>

          <select
            name="category"
            value={form.category}
            onChange={handleChange}
          >
            <option>Technology</option>
            <option>Education</option>
            <option>Travel</option>
            <option>Lifestyle</option>
            <option>Health</option>
            <option>Business</option>
            <option>Entertainment</option>
            <option>Other</option>
          </select>
        </div>
      </div>

      <div className="form-group">
        <div className="label-row">
          <label>Blog Content *</label>

          <span
            className={wordCount > 1000 ? "word-limit exceeded" : "word-limit"}
          >
            {wordCount}/1000 words
          </span>
        </div>

        <textarea
          name="content"
          placeholder="Write your blog content here..."
          value={form.content}
          onChange={handleChange}
          rows="8"
          required
        />

        <div className="word-progress">
          <div
            className="word-progress-fill"
            style={{
              width: `${Math.min((wordCount / 1000) * 100, 100)}%`
            }}
          />
        </div>
      </div>

      <div className="form-group">
        <label>Image URL (Optional)</label>

        <input
          type="url"
          name="image"
          placeholder="https://example.com/image.jpg"
          value={form.image}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label>Video URL (Optional)</label>

        <input
          type="url"
          name="video"
          placeholder="YouTube or video URL"
          value={form.video}
          onChange={handleChange}
        />
      </div>

      {error && <p className="form-error">{error}</p>}

      <div className="form-buttons">
        <button type="button" className="cancel-btn" onClick={onCancel}>
          Cancel
        </button>

        <button
          type="submit"
          className="submit-btn"
          disabled={wordCount > 1000}
        >
          {editingBlog ? "Update Blog" : "Publish Blog"}
        </button>
      </div>
    </form>
  );
}

export default BlogForm;