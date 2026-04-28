import { useState, useEffect, useCallback } from "react";

/**
 * Custom Hook: useLikes
 * ---------------------
 * Manages liked AND disliked items with localStorage persistence.
 * Stores full card data so cards are viewable even after a new search.
 * Like and dislike are mutually exclusive.
 *
 * Demonstrates:
 *  - useState for managing Maps of card data
 *  - useEffect for syncing state to localStorage
 *  - useCallback for memoized toggle functions
 *  - Custom hook pattern (reusable stateful logic)
 *
 * @param {string} storageKey — base localStorage key
 * @returns {{ toggleLike, toggleDislike, isLiked, isDisliked, likedCount, dislikedCount, likedCards, dislikedCards, removeLiked, removeDisliked }}
 */
function useLikes(storageKey = "react-card-gallery") {
  // Store full card objects keyed by ID
  const [likedCards, setLikedCards] = useState(() => {
    try {
      const stored = localStorage.getItem(`${storageKey}-likes`);
      return stored ? new Map(JSON.parse(stored)) : new Map();
    } catch {
      return new Map();
    }
  });

  const [dislikedCards, setDislikedCards] = useState(() => {
    try {
      const stored = localStorage.getItem(`${storageKey}-dislikes`);
      return stored ? new Map(JSON.parse(stored)) : new Map();
    } catch {
      return new Map();
    }
  });

  // Sync likes to localStorage
  useEffect(() => {
    localStorage.setItem(
      `${storageKey}-likes`,
      JSON.stringify([...likedCards.entries()])
    );
  }, [likedCards, storageKey]);

  // Sync dislikes to localStorage
  useEffect(() => {
    localStorage.setItem(
      `${storageKey}-dislikes`,
      JSON.stringify([...dislikedCards.entries()])
    );
  }, [dislikedCards, storageKey]);

  /**
   * Toggle like — stores full card data, removes from dislikes if present
   * @param {number} id - card ID
   * @param {object} cardData - full card object to store
   */
  const toggleLike = useCallback((id, cardData) => {
    setLikedCards((prev) => {
      const next = new Map(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.set(id, cardData);
        // Remove from dislikes
        setDislikedCards((prevDislikes) => {
          const nextDislikes = new Map(prevDislikes);
          nextDislikes.delete(id);
          return nextDislikes;
        });
      }
      return next;
    });
  }, []);

  /**
   * Toggle dislike — stores full card data, removes from likes if present
   * @param {number} id - card ID
   * @param {object} cardData - full card object to store
   */
  const toggleDislike = useCallback((id, cardData) => {
    setDislikedCards((prev) => {
      const next = new Map(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.set(id, cardData);
        // Remove from likes
        setLikedCards((prevLikes) => {
          const nextLikes = new Map(prevLikes);
          nextLikes.delete(id);
          return nextLikes;
        });
      }
      return next;
    });
  }, []);

  // Remove a single card from liked
  const removeLiked = useCallback((id) => {
    setLikedCards((prev) => {
      const next = new Map(prev);
      next.delete(id);
      return next;
    });
  }, []);

  // Remove a single card from disliked
  const removeDisliked = useCallback((id) => {
    setDislikedCards((prev) => {
      const next = new Map(prev);
      next.delete(id);
      return next;
    });
  }, []);

  const isLiked = useCallback((id) => likedCards.has(id), [likedCards]);
  const isDisliked = useCallback((id) => dislikedCards.has(id), [dislikedCards]);

  return {
    likedCards,
    dislikedCards,
    toggleLike,
    toggleDislike,
    isLiked,
    isDisliked,
    likedCount: likedCards.size,
    dislikedCount: dislikedCards.size,
    removeLiked,
    removeDisliked,
    // Helper to get arrays for rendering
    likedList: [...likedCards.values()],
    dislikedList: [...dislikedCards.values()],
  };
}

export default useLikes;
