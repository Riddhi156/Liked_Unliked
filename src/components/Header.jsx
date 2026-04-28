import PropTypes from "prop-types";
import "./Header.css";

/**
 * Header Component
 * ----------------
 * Displays app branding, search bar, clickable stats
 * (liked/disliked counts), theme toggle, and result info.
 *
 * Demonstrates:
 *  - Props & PropTypes
 *  - Event handling (onChange, onClick)
 *  - Conditional rendering
 *  - Clickable stat counters to open panels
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
  onOpenLiked,
  onOpenDisliked,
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
          <button
            className="header__stat header__stat--liked"
            id="liked-counter"
            onClick={onOpenLiked}
            title="View liked cards"
          >
            <span className="header__stat-icon">❤️</span>
            <span className="header__stat-count header__stat-count--liked">
              {likedCount}
            </span>
            <span className="header__stat-label">Liked</span>
          </button>

          <button
            className="header__stat header__stat--disliked"
            id="disliked-counter"
            onClick={onOpenDisliked}
            title="View disliked cards"
          >
            <span className="header__stat-icon">👎</span>
            <span className="header__stat-count header__stat-count--disliked">
              {dislikedCount}
            </span>
            <span className="header__stat-label">Disliked</span>
          </button>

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
  onOpenLiked: PropTypes.func.isRequired,
  onOpenDisliked: PropTypes.func.isRequired,
};

export default Header;
