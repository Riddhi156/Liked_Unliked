import PropTypes from "prop-types";
import "./Header.css";

/**
 * Header Component
 * ----------------
 * Displays app branding, search bar, stats (liked/disliked counts),
 * theme toggle, and result count info.
 *
 * Demonstrates:
 *  - Props & PropTypes
 *  - Event handling (onChange, onClick)
 *  - Conditional rendering
 *  - Dynamic UI based on search state
 */
function Header({
  searchQuery,
  onSearchChange,
  likedCount,
  dislikedCount,
  isDark,
  onThemeToggle,
  resultCount,
  isLoading,
  hasSearched,
  searchTopic,
}) {
  return (
    <header className="header" id="app-header">
      {/* Branding */}
      <div className="header__brand">
        <h1 className="header__title">
          <span className="header__title-icon">✦</span> Discover & Explore
        </h1>
        <p className="header__subtitle">
          Search any topic — get dynamic cards — like or dislike them
        </p>
      </div>

      {/* Controls Row */}
      <div className="header__controls">
        {/* Search */}
        <div className="header__search-wrap">
          <span className="header__search-icon">🔍</span>
          <input
            id="search-input"
            className="header__search"
            type="text"
            placeholder="Search any topic... (e.g. Space, AI, Music)"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            aria-label="Search any topic"
          />
          {searchQuery && (
            <button
              className="header__search-clear"
              onClick={() => onSearchChange("")}
              aria-label="Clear search"
            >
              ✕
            </button>
          )}
          {isLoading && <span className="header__search-spinner" />}
        </div>

        {/* Stats & Theme toggle */}
        <div className="header__actions">
          <div className="header__stat header__stat--liked" id="liked-counter">
            <span className="header__stat-icon">❤️</span>
            <span className="header__stat-count header__stat-count--liked">
              {likedCount}
            </span>
          </div>

          <div
            className="header__stat header__stat--disliked"
            id="disliked-counter"
          >
            <span className="header__stat-icon">👎</span>
            <span className="header__stat-count header__stat-count--disliked">
              {dislikedCount}
            </span>
          </div>

          <button
            className="header__theme-btn"
            id="theme-toggle"
            onClick={onThemeToggle}
            aria-label="Toggle theme"
          >
            {isDark ? "☀️" : "🌙"}
          </button>
        </div>
      </div>

      {/* Search result info */}
      {hasSearched && !isLoading && (
        <div className="header__result-info">
          <span className="header__result-count">
            {resultCount} {resultCount === 1 ? "result" : "results"}
          </span>
          <span className="header__result-topic">
            for &ldquo;{searchTopic}&rdquo;
          </span>
        </div>
      )}
    </header>
  );
}

Header.propTypes = {
  searchQuery: PropTypes.string.isRequired,
  onSearchChange: PropTypes.func.isRequired,
  likedCount: PropTypes.number.isRequired,
  dislikedCount: PropTypes.number.isRequired,
  isDark: PropTypes.bool.isRequired,
  onThemeToggle: PropTypes.func.isRequired,
  resultCount: PropTypes.number.isRequired,
  isLoading: PropTypes.bool.isRequired,
  hasSearched: PropTypes.bool.isRequired,
  searchTopic: PropTypes.string.isRequired,
};

export default Header;
