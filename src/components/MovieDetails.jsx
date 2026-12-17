
import { X, Star, Calendar, Clock, Film } from "lucide-react";

function MovieDetails({ movie, onClose }) {
  if (!movie) return null;

  const poster =
    movie.Poster && movie.Poster !== "N/A"
      ? movie.Poster
      : "https://placehold.co/300x450/20243a/ffffff?text=No+Poster";

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="details-modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          <X size={23} />
        </button>

        <div className="details-content">
          <img
            src={poster}
            alt={movie.Title}
            className="details-poster"
          />

          <div className="details-text">
            <span className="details-type">{movie.Type}</span>

            <h2>{movie.Title}</h2>

            <p className="details-year">{movie.Year}</p>

            <div className="details-rating">
              <Star size={19} fill="currentColor" />
              <strong>{movie.imdbRating || "N/A"}/10</strong>
              <span>IMDb Rating</span>
            </div>

            <div className="details-meta">
              <p><Calendar size={16} /> {movie.Released || "N/A"}</p>
              <p><Clock size={16} /> {movie.Runtime || "N/A"}</p>
              <p><Film size={16} /> {movie.Genre || "N/A"}</p>
            </div>

            <p><strong>Director:</strong> {movie.Director || "N/A"}</p>
            <p><strong>Actors:</strong> {movie.Actors || "N/A"}</p>
            <p><strong>Language:</strong> {movie.Language || "N/A"}</p>
            <p><strong>Country:</strong> {movie.Country || "N/A"}</p>

            <h3>Plot</h3>
            <p className="plot">{movie.Plot || "Plot unavailable."}</p>

            <p><strong>Awards:</strong> {movie.Awards || "N/A"}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MovieDetails;
