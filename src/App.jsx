import { useState, useCallback } from "react";
import Header from "./components/Header";
import Card from "./components/Card";
import Toast from "./components/Toast";
import Panel from "./components/Panel";
import useLikes from "./hooks/useLikes";
import useTheme from "./hooks/useTheme";
import useSearch from "./hooks/useSearch";
import "./App.css";

/**
 * App Component
 * -------------
 * Root component that orchestrates all features:
 *  - Renders Header with search bar and clickable stats
 *  - Fetches dynamic cards from Wikipedia API based on search query
 *  - Renders a variable number of Card components
 *  - Slide-out Panels to view liked / disliked cards
 *  - Manages toast notifications for like/dislike actions
 *  - Uses custom hooks for likes, theme, and search
 *
 * Demonstrates:
 *  - Custom hooks (useLikes, useTheme, useSearch)
 *  - useState for search query, toast, and panel state
 *  - useCallback for memoized handlers
 *  - Dynamic data fetching (no fixed card count)
 *  - Lifting state up (likes managed here, passed as props)
 *  - Conditional rendering (loading, empty, error states, panels)
 *  - Array methods (.map) for data transformation
 */
function App() {
  const {
    toggleLike,
    toggleDislike,
    isLiked,
    isDisliked,
    likedCount,
    dislikedCount,
    likedList,
    dislikedList,
    removeLiked,
    removeDisliked,
  } = useLikes();

  const { isDark, toggleTheme } = useTheme();
  const { results, isLoading, error, hasSearched, searchTopic, search } =
    useSearch(400);

  const [searchQuery, setSearchQuery] = useState("");
  const [toast, setToast] = useState(null);
  const [panelOpen, setPanelOpen] = useState(null); // "liked" | "disliked" | null

  // Handle search input changes
  const handleSearchChange = useCallback(
    (value) => {
      setSearchQuery(value);
      search(value);
    },
    [search]
  );

  // Like toggle — passes full card data for storage
  const handleToggleLike = useCallback(
    (id) => {
      const card = results.find((c) => c.id === id);
      const wasLiked = isLiked(id);
      toggleLike(id, card);

      setToast({
        id: Date.now(),
        message: wasLiked
          ? `Removed "${card?.title}" from likes`
          : `Liked "${card?.title}"! ✨`,
        type: wasLiked ? "unliked" : "liked",
      });
    },
    [isLiked, toggleLike, results]
  );

  // Dislike toggle — passes full card data for storage
  const handleToggleDislike = useCallback(
    (id) => {
      const card = results.find((c) => c.id === id);
      const wasDisliked = isDisliked(id);
      toggleDislike(id, card);

      setToast({
        id: Date.now(),
        message: wasDisliked
          ? `Removed dislike from "${card?.title}"`
          : `Disliked "${card?.title}"`,
        type: wasDisliked ? "unliked" : "disliked",
      });
    },
    [isDisliked, toggleDislike, results]
  );

  const handleCloseToast = useCallback(() => setToast(null), []);

  // Panel handlers
  const handleOpenLiked = useCallback(() => setPanelOpen("liked"), []);
  const handleOpenDisliked = useCallback(() => setPanelOpen("disliked"), []);
  const handleClosePanel = useCallback(() => setPanelOpen(null), []);

  // Remove from panel with toast
  const handleRemoveLiked = useCallback(
    (id) => {
      const card = likedList.find((c) => c.id === id);
      removeLiked(id);
      setToast({
        id: Date.now(),
        message: `Removed "${card?.title}" from likes`,
        type: "unliked",
      });
    },
    [removeLiked, likedList]
  );

  const handleRemoveDisliked = useCallback(
    (id) => {
      const card = dislikedList.find((c) => c.id === id);
      removeDisliked(id);
      setToast({
        id: Date.now(),
        message: `Removed "${card?.title}" from dislikes`,
        type: "unliked",
      });
    },
    [removeDisliked, dislikedList]
  );

  return (
    <div className="app">
      <Header
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
        likedCount={likedCount}
        dislikedCount={dislikedCount}
        isDark={isDark}
        onThemeToggle={toggleTheme}
        resultCount={results.length}
        isLoading={isLoading}
        hasSearched={hasSearched}
        searchTopic={searchTopic}
        onOpenLiked={handleOpenLiked}
        onOpenDisliked={handleOpenDisliked}
      />

      {/* Card Grid */}
      <main className="app__grid" id="card-grid">
        {/* Loading State */}
        {isLoading && (
          <div className="app__loading">
            <div className="app__loading-spinner" />
            <p className="app__loading-text">
              Searching for &ldquo;{searchQuery}&rdquo;...
            </p>
          </div>
        )}

        {/* Error State */}
        {error && !isLoading && (
          <div className="app__empty">
            <span className="app__empty-icon">⚠️</span>
            <p className="app__empty-text">{error}</p>
            <p className="app__empty-hint">
              Check your connection and try again
            </p>
          </div>
        )}

        {/* Welcome — No search yet */}
        {!isLoading && !error && !hasSearched && (
          <div className="app__welcome">
            <span className="app__welcome-icon">🔍</span>
            <h2 className="app__welcome-title">Search any topic</h2>
            <p className="app__welcome-text">
              Type in the search bar above to discover cards about any subject.
              <br />
              You&apos;ll get a dynamic number of results to like or dislike!
            </p>
            <div className="app__welcome-suggestions">
              {["Space", "Music", "AI", "History", "Nature", "Sports"].map(
                (topic) => (
                  <button
                    key={topic}
                    className="app__suggestion-chip"
                    onClick={() => handleSearchChange(topic)}
                  >
                    {topic}
                  </button>
                )
              )}
            </div>
          </div>
        )}

        {/* No results found */}
        {!isLoading && !error && hasSearched && results.length === 0 && (
          <div className="app__empty">
            <span className="app__empty-icon">😕</span>
            <p className="app__empty-text">No results found</p>
            <p className="app__empty-hint">Try a different search term</p>
          </div>
        )}

        {/* Results */}
        {!isLoading &&
          !error &&
          results.length > 0 &&
          results.map((card) => (
            <Card
              key={card.id}
              id={card.id}
              title={card.title}
              description={card.description}
              category={card.category}
              gradient={card.gradient}
              icon={card.icon}
              liked={isLiked(card.id)}
              disliked={isDisliked(card.id)}
              onToggleLike={handleToggleLike}
              onToggleDislike={handleToggleDislike}
              url={card.url}
            />
          ))}
      </main>

      {/* Footer */}
      <footer className="app__footer">
        Built with <span className="app__footer-heart">❤️</span> using React +
        Hooks | Powered by Wikipedia API
      </footer>

      {/* Liked Panel */}
      <Panel
        isOpen={panelOpen === "liked"}
        onClose={handleClosePanel}
        title="Liked Cards"
        icon="❤️"
        cards={likedList}
        onRemove={handleRemoveLiked}
        accentClass="panel--liked"
      />

      {/* Disliked Panel */}
      <Panel
        isOpen={panelOpen === "disliked"}
        onClose={handleClosePanel}
        title="Disliked Cards"
        icon="👎"
        cards={dislikedList}
        onRemove={handleRemoveDisliked}
        accentClass="panel--disliked"
      />

      {/* Toast Notification */}
      {toast && (
        <Toast
          key={toast.id}
          message={toast.message}
          type={toast.type}
          onClose={handleCloseToast}
        />
      )}
    </div>
  );
}

export default App;
