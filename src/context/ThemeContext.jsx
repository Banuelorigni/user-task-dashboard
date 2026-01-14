// ==========================================
// THEME CONTEXT (Think: Global theme service / preference manager)
// ==========================================
// Similar to AuthContext, this provides theme state to all components
// Like a settings service that persists user preferences

import { createContext, useContext, useState, useEffect } from 'react';

// Create Context (Think: Creating a global service interface)
const ThemeContext = createContext(null);

// ==========================================
// PROVIDER COMPONENT (Think: Theme service implementation)
// ==========================================
export function ThemeProvider({ children }) {
  // STATE: Initialize from localStorage or default to 'light'
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    return savedTheme || 'light';
  });

  // EFFECT: Apply theme class to document root and save to localStorage
  // This runs whenever theme changes (Think: Observer pattern / Event listener)
  useEffect(() => {
    const root = document.documentElement;
    
    // Remove both classes first
    root.classList.remove('light', 'dark');
    
    // Add current theme class
    root.classList.add(theme);
    
    // Persist to localStorage (Think: Save user preference to database)
    localStorage.setItem('theme', theme);
  }, [theme]); // Runs when theme changes

  // ==========================================
  // BUSINESS LOGIC METHODS
  // ==========================================

  // Toggle between light and dark
  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  // Set specific theme
  const setLightTheme = () => setTheme('light');
  const setDarkTheme = () => setTheme('dark');

  // VALUE: The "API" we expose to consuming components
  const value = {
    theme,              // Current theme ('light' or 'dark')
    isDark: theme === 'dark',  // Boolean helper
    isLight: theme === 'light', // Boolean helper
    toggleTheme,        // Toggle method
    setLightTheme,      // Set light theme
    setDarkTheme,       // Set dark theme
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

// ==========================================
// CUSTOM HOOK (Think: Helper to access theme service)
// ==========================================
export function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }

  return context;
}
