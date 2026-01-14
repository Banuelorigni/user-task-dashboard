// ==========================================
// MUTATION HOOK (Think: For POST/PUT/DELETE operations)
// ==========================================
// This doesn't auto-fetch on mount - it's for user-triggered actions
// Like a service method you call from a controller endpoint

import { useState } from 'react';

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
