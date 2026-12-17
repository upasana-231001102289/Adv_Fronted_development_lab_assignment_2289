import React from "react";

function getYouTubeEmbedUrl(url) {
  try {
    const parsed = new URL(url);

    let videoId = "";

    if (parsed.hostname.includes("youtu.be")) {
      videoId = parsed.pathname.slice(1);
    } else if (parsed.hostname.includes("youtube.com")) {
      if (parsed.pathname === "/watch") {
        videoId = parsed.searchParams.get("v") || "";
      } else if (parsed.pathname.startsWith("/embed/")) {
        videoId = parsed.pathname.split("/")[2];
      } else if (parsed.pathname.startsWith("/shorts/")) {
        videoId = parsed.pathname.split("/")[2];
      }
    }

    return videoId
      ? `https://www.youtube-nocookie.com/embed/${videoId}`
      : "";
  } catch {
    return "";
  }
}

function BlogDetails({ blog, onClose }) {
  if (!blog) return null;

  const videoUrl = blog.video
    ? getYouTubeEmbedUrl(blog.video)
    : "";

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="blog-details-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <button className="close-btn details-close" onClick={onClose}>
          ×
        </button>

        <span className="category-badge details-category">
          {blog.category}
        </span>

        <h1>{blog.title}</h1>

        <div className="details-meta">
          <span>By {blog.author}</span>
          <span>
            {blog.createdAt
              ? new Date(blog.createdAt).toLocaleDateString()
              : ""}
          </span>
        </div>

        {blog.image && (
          <img
            src={blog.image}
            alt={blog.title}
            className="details-image"
          />
        )}

        <div className="details-content">{blog.content}</div>

        {blog.video && (
          <div className="details-video">
            <h3>Related Video</h3>

            {videoUrl ? (
              <iframe
                src={videoUrl}
                title="Blog video"
                allowFullScreen
                loading="lazy"
              />
            ) : (
              <a href={blog.video} target="_blank" rel="noreferrer">
                Watch Video
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default BlogDetails;