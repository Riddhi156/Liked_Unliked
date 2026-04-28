import { useState, useEffect, useRef, useCallback } from "react";

/**
 * Custom Hook: useSearch
 * ----------------------
 * Fetches dynamic search results from Wikipedia API.
 * Returns a variable number of cards based on the query.
 *
 * Demonstrates:
 *  - useState for results, loading, and error states
 *  - useEffect for API calls with cleanup (AbortController)
 *  - useRef for debounce timer
 *  - useCallback for memoized search trigger
 *  - Async/await pattern with error handling
 *
 * @param {number} debounceMs — debounce delay in milliseconds
 * @returns {{ results, isLoading, error, hasSearched, searchTopic }}
 */

// Color palette for dynamic gradient generation
const GRADIENTS = [
  "linear-gradient(135deg, #f97316, #ec4899)",
  "linear-gradient(135deg, #6366f1, #8b5cf6)",
  "linear-gradient(135deg, #06b6d4, #3b82f6)",
  "linear-gradient(135deg, #22c55e, #14b8a6)",
  "linear-gradient(135deg, #1e1b4b, #7c3aed)",
  "linear-gradient(135deg, #f59e0b, #d97706)",
  "linear-gradient(135deg, #e11d48, #f43f5e)",
  "linear-gradient(135deg, #10b981, #6366f1)",
  "linear-gradient(135deg, #8b5cf6, #ec4899)",
  "linear-gradient(135deg, #0ea5e9, #22d3ee)",
  "linear-gradient(135deg, #a855f7, #f43f5e)",
  "linear-gradient(135deg, #14b8a6, #06b6d4)",
  "linear-gradient(135deg, #f43f5e, #f97316)",
  "linear-gradient(135deg, #6366f1, #06b6d4)",
  "linear-gradient(135deg, #eab308, #22c55e)",
];

// Icons for dynamic card generation
const ICONS = [
  "📖", "🔬", "🌍", "💡", "🎯", "🧪", "📊", "🏛️",
  "🎨", "🔭", "🧬", "⚡", "🌐", "📚", "🎓", "🔗",
  "🧠", "💻", "🎭", "🏆", "🛠️", "🌿", "🎵", "🗺️",
];

function useSearch(debounceMs = 500) {
  const [results, setResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [hasSearched, setHasSearched] = useState(false);
  const [searchTopic, setSearchTopic] = useState("");

  const debounceRef = useRef(null);
  const abortRef = useRef(null);

  /**
   * Fetches search results from the Wikipedia API.
   * Uses the opensearch endpoint for suggestions,
   * then fetches extracts for richer descriptions.
   */
  const fetchResults = useCallback(async (query) => {
    // Cancel any previous in-flight request
    if (abortRef.current) {
      abortRef.current.abort();
    }

    const trimmed = query.trim();
    if (!trimmed) {
      setResults([]);
      setHasSearched(false);
      setSearchTopic("");
      setError(null);
      return;
    }

    const controller = new AbortController();
    abortRef.current = controller;

    setIsLoading(true);
    setError(null);
    setSearchTopic(trimmed);

    try {
      // Step 1: Search for page titles matching the query
      const searchUrl =
        `https://en.wikipedia.org/w/api.php?` +
        `action=query&list=search&srsearch=${encodeURIComponent(trimmed)}` +
        `&srlimit=50&format=json&origin=*`;

      const searchRes = await fetch(searchUrl, { signal: controller.signal });
      if (!searchRes.ok) throw new Error("Failed to fetch results");
      const searchData = await searchRes.json();

      const pages = searchData.query?.search || [];

      if (pages.length === 0) {
        setResults([]);
        setHasSearched(true);
        setIsLoading(false);
        return;
      }

      // Step 2: Get page extracts for descriptions
      const pageIds = pages.map((p) => p.pageid).join("|");
      const extractUrl =
        `https://en.wikipedia.org/w/api.php?` +
        `action=query&pageids=${pageIds}` +
        `&prop=extracts|info&exintro=true&explaintext=true&exsentences=3` +
        `&inprop=url&format=json&origin=*`;

      const extractRes = await fetch(extractUrl, { signal: controller.signal });
      if (!extractRes.ok) throw new Error("Failed to fetch details");
      const extractData = await extractRes.json();

      const pagesMap = extractData.query?.pages || {};

      // Build card data from results
      const cards = pages.map((page, index) => {
        const detail = pagesMap[page.pageid];
        const extract = detail?.extract || "";
        // Clean up the snippet (remove HTML tags from search snippet)
        const cleanSnippet = page.snippet
          ? page.snippet.replace(/<[^>]*>/g, "")
          : "";

        return {
          id: page.pageid,
          title: page.title,
          description: extract || cleanSnippet || "No description available.",
          category: trimmed.charAt(0).toUpperCase() + trimmed.slice(1),
          gradient: GRADIENTS[index % GRADIENTS.length],
          icon: ICONS[index % ICONS.length],
          url: detail?.fullurl || `https://en.wikipedia.org/?curid=${page.pageid}`,
        };
      });

      setResults(cards);
      setHasSearched(true);
    } catch (err) {
      if (err.name !== "AbortError") {
        setError("Something went wrong. Please try again.");
        setResults([]);
      }
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * Debounced search handler — called on every input change.
   * Waits for the user to stop typing before firing the API call.
   */
  const search = useCallback(
    (query) => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }

      if (!query.trim()) {
        setResults([]);
        setHasSearched(false);
        setSearchTopic("");
        setError(null);
        setIsLoading(false);
        return;
      }

      setIsLoading(true);

      debounceRef.current = setTimeout(() => {
        fetchResults(query);
      }, debounceMs);
    },
    [fetchResults, debounceMs]
  );

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
      if (abortRef.current) abortRef.current.abort();
    };
  }, []);

  return {
    results,
    isLoading,
    error,
    hasSearched,
    searchTopic,
    search,
  };
}

export default useSearch;
