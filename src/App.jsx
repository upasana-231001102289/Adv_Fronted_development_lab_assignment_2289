
import { useState, useEffect } from "react";
import { Film, Heart, Clapperboard } from "lucide-react";

import SearchBar from "./components/SearchBar";
import MovieCard from "./components/MovieCard";
import MovieDetails from "./components/MovieDetails";
import Pagination from "./components/Pagination";

import {
  searchMovies,
  getMovieDetails,
} from "./services/movieApi";

import "./App.css";

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  const [movies, setMovies] = useState([]);
  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("movieFavorites")) || [];
    } catch {
      return [];
    }
  });

  const [selectedMovie, setSelectedMovie] = useState(null);

  const [currentPage, setCurrentPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);

  const [loading, setLoading] = useState(false);
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [error, setError] = useState("");

  const [activeTab, setActiveTab] = useState("search");

  const totalPages = Math.ceil(totalResults / 10);

  // Debouncing: wait 500ms after the user stops typing
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm.trim());
      setCurrentPage(1);
    }, 500);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  // Fetch movies whenever the debounced search or page changes
  useEffect(() => {
    if (activeTab !== "search" || !debouncedSearch) {
      setMovies([]);
      setTotalResults(0);
      setLoading(false);
      setError("");
      return;
    }

    let ignore = false;

    const fetchMovies = async () => {
      setLoading(true);
      setError("");

      try {
        const data = await searchMovies(
          debouncedSearch,
          currentPage
        );

        if (!ignore) {
          setMovies(data.Search || []);
          setTotalResults(Number(data.totalResults) || 0);
        }
      } catch (err) {
        if (!ignore) {
          setMovies([]);
          setTotalResults(0);
          setError(err.message || "Something went wrong.");
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    fetchMovies();

    return () => {
      ignore = true;
    };
  }, [debouncedSearch, currentPage, activeTab]);

  // Save favorites in localStorage
  useEffect(() => {
    localStorage.setItem("movieFavorites", JSON.stringify(favorites));
  }, [favorites]);

  // Add or remove a favorite
  const toggleFavorite = (movie) => {
    setFavorites((previous) => {
      const alreadyFavorite = previous.some(
        (item) => item.imdbID === movie.imdbID
      );

      if (alreadyFavorite) {
        return previous.filter(
          (item) => item.imdbID !== movie.imdbID
        );
      }

      return [...previous, movie];
    });
  };

  // Fetch complete movie details
  const handleViewDetails = async (imdbID) => {
    setDetailsLoading(true);
    setSelectedMovie(null);

    try {
      const data = await getMovieDetails(imdbID);
      setSelectedMovie(data);
    } catch (err) {
      setError(err.message || "Unable to load movie details.");
    } finally {
      setDetailsLoading(false);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();

    const term = searchTerm.trim();

    if (!term) {
      setError("Please enter a movie name.");
      return;
    }

    setError("");
    setActiveTab("search");
    setCurrentPage(1);
    setDebouncedSearch(term);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const isFavorite = (movie) =>
    favorites.some((item) => item.imdbID === movie.imdbID);

  const displayedMovies =
    activeTab === "favorites" ? favorites : movies;

  return (
    <div className="app">
      <header className="navbar">
        <div className="nav-container">
          <div className="logo">
            <Clapperboard size={29} />
            <span>Cine<span className="logo-highlight">Scope</span></span>
          </div>

          <div className="nav-links">
            <button
              className={activeTab === "search" ? "nav-active" : ""}
              onClick={() => setActiveTab("search")}
            >
              <Film size={17} />
              Discover
            </button>

            <button
              className={activeTab === "favorites" ? "nav-active" : ""}
              onClick={() => setActiveTab("favorites")}
            >
              <Heart size={17} />
              Favorites
              <span className="favorite-count">{favorites.length}</span>
            </button>
          </div>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="hero-content">
            <span className="hero-tag">YOUR MOVIE DISCOVERY HUB</span>

            <h1>
              Find Your Next
              <br />
              <span>Favorite Movie.</span>
            </h1>

            <p>
              Explore movies, discover stories, check ratings,
              and save your favorite films in one place.
            </p>

            {activeTab === "search" && (
              <SearchBar
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                onSearch={handleSearchSubmit}
              />
            )}
          </div>
        </section>

        <section className="content-section">
          <div className="section-heading">
            <div>
              <span className="section-label">
                {activeTab === "favorites" ? "YOUR COLLECTION" : "EXPLORE"}
              </span>

              <h2>
                {activeTab === "favorites"
                  ? "My Favorites"
                  : debouncedSearch
                  ? `Results for "${debouncedSearch}"`
                  : "Discover Movies"}
              </h2>

              <p>
                {activeTab === "favorites"
                  ? `${favorites.length} saved movies`
                  : debouncedSearch
                  ? `${totalResults} movies found`
                  : "Search for a movie to explore its details."}
              </p>
            </div>
          </div>

          {activeTab === "search" && loading && (
            <div className="status-message">
              <div className="spinner"></div>
              <p>Searching movies...</p>
            </div>
          )}

          {activeTab === "search" && !loading && error && (
            <div className="status-message error-message">
              <p>{error}</p>
            </div>
          )}

          {activeTab === "search" &&
            !loading &&
            !error &&
            !debouncedSearch && (
              <div className="empty-state">
                <Film size={48} />
                <h3>Start Exploring</h3>
                <p>Enter a movie title above to find your next watch.</p>
              </div>
            )}

          {!loading &&
            !error &&
            activeTab === "search" &&
            debouncedSearch &&
            movies.length === 0 && (
              <div className="empty-state">
                <Film size={48} />
                <h3>No Movies Found</h3>
                <p>Try searching with a different movie title.</p>
              </div>
            )}

          {activeTab === "favorites" && favorites.length === 0 && (
            <div className="empty-state">
              <Heart size={48} />
              <h3>No Favorites Yet</h3>
              <p>Search for movies and click the heart icon to save them.</p>
              <button
                className="details-btn empty-action"
                onClick={() => setActiveTab("search")}
              >
                Discover Movies
              </button>
            </div>
          )}

          {!loading && displayedMovies.length > 0 && (
            <div className="movie-grid">
              {displayedMovies.map((movie) => (
                <MovieCard
                  key={movie.imdbID}
                  movie={movie}
                  onViewDetails={handleViewDetails}
                  isFavorite={isFavorite(movie)}
                  onToggleFavorite={toggleFavorite}
                />
              ))}
            </div>
          )}

          {activeTab === "search" &&
            !loading &&
            movies.length > 0 && (
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
              />
            )}
        </section>
      </main>

      {detailsLoading && (
        <div className="details-loading">
          <div className="spinner"></div>
          <p>Loading movie details...</p>
        </div>
      )}

      {selectedMovie && (
        <MovieDetails
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
        />
      )}

      <footer className="footer">
        <div className="logo footer-logo">
          <Clapperboard size={23} />
          <span>Cine<span className="logo-highlight">Scope</span></span>
        </div>
        <p>Discover stories. Explore cinema. Save your favorites.</p>
        <span>Movie data provided by OMDb API.</span>
      </footer>
    </div>
  );
}

export default App;
