import { useState, useEffect, useCallback } from "react";

/**
 * Custom Hook: useLikes
 * ---------------------
 * Manages liked AND disliked items with localStorage persistence.
 * Like and dislike are mutually exclusive — liking a disliked item
 * removes the dislike, and vice-versa.
 *
 * Demonstrates:
 *  - useState for managing Sets of IDs
 *  - useEffect for syncing state to localStorage
 *  - useCallback for memoized toggle functions
 *  - Custom hook pattern (reusable stateful logic)
 *
 * @param {string} storageKey — base localStorage key
 * @returns {{ toggleLike, toggleDislike, isLiked, isDisliked, likedCount, dislikedCount }}
 */
function useLikes(storageKey = "react-card-gallery") {
  // Initialize liked IDs from localStorage
  const [likedIds, setLikedIds] = useState(() => {
    try {
      const stored = localStorage.getItem(`${storageKey}-likes`);
      return stored ? new Set(JSON.parse(stored)) : new Set();
    } catch {
      return new Set();
    }
  });

  // Initialize disliked IDs from localStorage
  const [dislikedIds, setDislikedIds] = useState(() => {
    try {
      const stored = localStorage.getItem(`${storageKey}-dislikes`);
      return stored ? new Set(JSON.parse(stored)) : new Set();
    } catch {
      return new Set();
    }
  });

  // Sync likes to localStorage
  useEffect(() => {
    localStorage.setItem(`${storageKey}-likes`, JSON.stringify([...likedIds]));
  }, [likedIds, storageKey]);

  // Sync dislikes to localStorage
  useEffect(() => {
    localStorage.setItem(
      `${storageKey}-dislikes`,
      JSON.stringify([...dislikedIds])
    );
  }, [dislikedIds, storageKey]);

  // Toggle like — removes dislike if present
  const toggleLike = useCallback((id) => {
    setLikedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
        // Remove from dislikes (mutually exclusive)
        setDislikedIds((prevDislikes) => {
          const nextDislikes = new Set(prevDislikes);
          nextDislikes.delete(id);
          return nextDislikes;
        });
      }
      return next;
    });
  }, []);

  // Toggle dislike — removes like if present
  const toggleDislike = useCallback((id) => {
    setDislikedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
        // Remove from likes (mutually exclusive)
        setLikedIds((prevLikes) => {
          const nextLikes = new Set(prevLikes);
          nextLikes.delete(id);
          return nextLikes;
        });
      }
      return next;
    });
  }, []);

  const isLiked = useCallback((id) => likedIds.has(id), [likedIds]);
  const isDisliked = useCallback((id) => dislikedIds.has(id), [dislikedIds]);

  return {
    likedIds,
    dislikedIds,
    toggleLike,
    toggleDislike,
    isLiked,
    isDisliked,
    likedCount: likedIds.size,
    dislikedCount: dislikedIds.size,
  };
}

export default useLikes;
