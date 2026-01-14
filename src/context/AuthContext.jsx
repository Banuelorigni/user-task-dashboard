// ==========================================
// GLOBAL STATE MANAGEMENT (Think: Session Management / Application State)
// ==========================================
// Context API is like having a global singleton service that all components can access
// Similar to how you might inject a UserService or SessionManager across your backend

import { createContext, useContext, useState, useEffect } from 'react';
import { authService } from '../services/api';

// Create Context (Think: Creating a global service interface)
const AuthContext = createContext(null);

// ==========================================
// PROVIDER COMPONENT (Think: Dependency Injection Container)
// ==========================================
// This wraps your app and provides authentication state to all child components
// Like how Spring Boot's @Autowired or .NET's DI container injects services
export function AuthProvider({ children }) {
  // STATE: Local component state (Think: Instance variables in a class)
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // LIFECYCLE: useEffect runs after component renders (Think: @PostConstruct or initialization logic)
  // This checks if user is already logged in (e.g., from localStorage/session)
  useEffect(() => {
    // Check for existing session on app load
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []); // Empty array = run once on mount (like constructor or init method)

  // ==========================================
  // BUSINESS LOGIC METHODS (Think: Service methods)
  // ==========================================

  const login = async (email, password) => {
    setLoading(true);
    setError(null);

    const { data, error: apiError } = await authService.login(email, password);

    if (apiError) {
      setError(apiError);
      setLoading(false);
      return { success: false, error: apiError };
    }

    // Store user in state and localStorage (Think: Session storage)
    setUser(data.user);
    localStorage.setItem('user', JSON.stringify(data.user));
    localStorage.setItem('token', data.token);
    setLoading(false);

    return { success: true };
  };

  const logout = async () => {
    await authService.logout();

    // Clear state and storage
    setUser(null);
    localStorage.removeItem('user');
    localStorage.removeItem('token');
  };

  // VALUE: The "API" we expose to consuming components (Think: Public interface)
  const value = {
    user,           // Current authenticated user (like req.user in Express)
    loading,        // Loading state for async operations
    error,          // Error messages
    login,          // Login method
    logout,         // Logout method
    isAuthenticated: !!user, // Boolean helper (like checking if session exists)
  };

  // RENDER: Provide the context value to all children
  // All child components can now access auth state/methods
  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

// ==========================================
// CUSTOM HOOK (Think: Helper utility to access the service)
// ==========================================
// This is a convenience function to access auth context
// Like a static helper: AuthService.getCurrentUser()
export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }

  return context;
}
