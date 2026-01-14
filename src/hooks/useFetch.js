// ==========================================
// CUSTOM HOOK: Data Fetching Pattern
// ==========================================
// Think of this as a reusable "fetch helper" or "repository base class"
// It handles loading states, error handling, and data management
// Similar to how you might have a BaseRepository with common CRUD logic

import { useState, useEffect } from 'react';

// ==========================================
// GENERIC FETCH HOOK (Think: Generic Repository Pattern)
// ==========================================
// This encapsulates the common pattern of: loading → fetch → success/error
// Usage: const { data, loading, error, refetch } = useFetch(userService.getAll);

export function useFetch(fetchFunction, dependencies = []) {
  // STATE: Track request lifecycle (Think: Response state machine)
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // FETCH LOGIC (Think: The actual API call with error handling)
  const fetchData = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetchFunction();

      if (response.error) {
        setError(response.error);
      } else {
        setData(response.data);
      }
    } catch (err) {
      setError(err.message || 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  // LIFECYCLE: Auto-fetch on component mount (Think: @PostConstruct or init())
  useEffect(() => {
    fetchData();
  }, dependencies); // Re-fetch when dependencies change

  // RETURN: Expose data, states, and refetch function
  return {
    data,           // The fetched data (like response body)
    loading,        // Is request in progress?
    error,          // Error message if any
    refetch: fetchData, // Manual refetch trigger (like refresh button)
  };
}

// ==========================================
// SPECIALIZED HOOK: Fetch with ID parameter
// ==========================================
// For endpoints like GET /api/users/:id
export function useFetchById(fetchFunction, id) {
  return useFetch(() => fetchFunction(id), [id]);
}

// ==========================================
// MUTATION HOOK (Think: For POST/PUT/DELETE operations)
// ==========================================
// This doesn't auto-fetch on mount - it's for user-triggered actions
// Like a service method you call from a controller endpoint

export function useMutation(mutationFunction) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [data, setData] = useState(null);

  // EXECUTE MUTATION (Think: Execute command / transaction)
  const mutate = async (...args) => {
    setLoading(true);
    setError(null);

    try {
      const response = await mutationFunction(...args);

      if (response.error) {
        setError(response.error);
        return { success: false, error: response.error };
      }

      setData(response.data);
      return { success: true, data: response.data };
    } catch (err) {
      const errorMsg = err.message || 'An error occurred';
      setError(errorMsg);
      return { success: false, error: errorMsg };
    } finally {
      setLoading(false);
    }
  };

  // RESET: Clear error/data states (like clearing validation errors)
  const reset = () => {
    setLoading(false);
    setError(null);
    setData(null);
  };

  return {
    mutate,   // The function to trigger the mutation
    loading,  // Is mutation in progress?
    error,    // Error from mutation
    data,     // Response data from mutation
    reset,    // Reset to initial state
  };
}
