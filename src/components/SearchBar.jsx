
import { Search, X } from "lucide-react";

function SearchBar({ searchTerm, setSearchTerm, onSearch }) {
  return (
    <form className="search-form" onSubmit={onSearch}>
      <Search size={21} />

      <input
        type="text"
        placeholder="Search movies by title..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {searchTerm && (
        <button
          type="button"
          className="clear-btn"
          onClick={() => setSearchTerm("")}
          aria-label="Clear search"
        >
          <X size={18} />
        </button>
      )}

      <button type="submit" className="search-btn">
        Search
      </button>
    </form>
  );
}

export default SearchBar;
