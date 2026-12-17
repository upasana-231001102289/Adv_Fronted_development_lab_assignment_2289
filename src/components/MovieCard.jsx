
import { Heart, Star } from "lucide-react";

function MovieCard({ movie, onViewDetails, isFavorite, onToggleFavorite }) {
  const poster =
    movie.Poster && movie.Poster !== "N/A"
      ? movie.Poster
      : "https://placehold.co/300x450/20243a/ffffff?text=No+Poster";

  return (
    <div className="movie-card">
      <div className="poster-container">
        <img
          src={poster}
          alt={movie.Title}
          className="movie-poster"
          onError={(e) => {
            e.currentTarget.src =
              "https://placehold.co/300x450/20243a/ffffff?text=No+Poster";
          }}
        />

        <button
          className={`favorite-btn ${isFavorite ? "active" : ""}`}
          onClick={() => onToggleFavorite(movie)}
          aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
        >
          <Heart size={20} fill={isFavorite ? "currentColor" : "none"} />
        </button>
      </div>

      <div className="movie-info">
        <h3>{movie.Title}</h3>

        <div className="movie-meta">
          <span>{movie.Year}</span>
          <span className="rating">
            <Star size={15} fill="currentColor" />
            {movie.imdbRating && movie.imdbRating !== "N/A"
              ? movie.imdbRating
              : "Not rated"}
          </span>
        </div>

        <button
          className="details-btn"
          onClick={() => onViewDetails(movie.imdbID)}
        >
          View Details
        </button>
      </div>
    </div>
  );
}

export default MovieCard;
