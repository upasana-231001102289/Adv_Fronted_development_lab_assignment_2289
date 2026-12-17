
import axios from "axios";

const API_KEY = import.meta.env.VITE_OMDB_API_KEY;
const BASE_URL = "https://www.omdbapi.com/";

const movieApi = axios.create({
  baseURL: BASE_URL,
  params: {
    apikey: API_KEY,
  },
});

// Search movies
export const searchMovies = async (searchTerm, page = 1) => {
  const response = await movieApi.get("/", {
    params: {
      s: searchTerm,
      type: "movie",
      page,
    },
  });

  if (response.data.Response === "False") {
    throw new Error(response.data.Error || "Movies not found.");
  }

  return response.data;
};

// Get complete movie details
export const getMovieDetails = async (imdbID) => {
  const response = await movieApi.get("/", {
    params: {
      i: imdbID,
      plot: "full",
    },
  });

  if (response.data.Response === "False") {
    throw new Error(response.data.Error || "Movie details not found.");
  }

  return response.data;
};
