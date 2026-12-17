import React from "react";

function BlogCard({ blog, onEdit, onDelete, onView }) {
  const getWordCount = (text) => {
    return text.trim() ? text.trim().split(/\s+/).length : 0;
  };

  return (
    <article className="blog-card">
      <div className="blog-image-wrapper">
        {blog.image ? (
          <img
            src={blog.image}
            alt={blog.title}
            className="blog-image"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
        ) : (
          <div className="image-placeholder">No Image</div>
        )}

        <span className="category-badge">{blog.category}</span>
      </div>

      <div className="blog-card-content">
        <div className="blog-meta">
          <span>{blog.author}</span>
          <span>
            {blog.createdAt
              ? new Date(blog.createdAt).toLocaleDateString()
              : "Recently"}
          </span>
        </div>

        <h3>{blog.title}</h3>

        <p className="blog-description">
          {blog.content.slice(0, 130)}
          {blog.content.length > 130 ? "..." : ""}
        </p>

        <div className="blog-card-footer">
          <span className="word-count">
            {getWordCount(blog.content)} words
          </span>

          <button className="read-more-btn" onClick={() => onView(blog)}>
            Read More →
          </button>
        </div>

        <div className="blog-actions">
          <button className="edit-btn" onClick={() => onEdit(blog)}>
            Edit
          </button>

          <button className="delete-btn" onClick={() => onDelete(blog.id)}>
            Delete
          </button>
        </div>
      </div>
    </article>
  );
}

export default BlogCard;