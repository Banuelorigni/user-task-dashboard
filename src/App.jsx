// ==========================================
// MAIN APP COMPONENT (Think: Application Entry Point / Router Configuration)
// ==========================================
// This is like your main() function or Spring Boot Application class
// It sets up routing (like Express routes) and global providers (like middleware)

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import Layout from './components/common/Layout';
import Dashboard from './components/Dashboard/Dashboard';
import Settings from './components/Settings/Settings';
import Login from './components/common/Login';
import './index.css';

// ==========================================
// APP COMPONENT (Think: Application bootstrap)
// ==========================================
function App() {
  return (
    // PROVIDERS: Wrap entire app with global state providers
    // ThemeProvider: Makes theme (dark/light mode) available to all components
    // AuthProvider: Makes authentication available to all child components
    <ThemeProvider>
      <AuthProvider>
        {/* ROUTER: Like defining routes in Express or Spring */}
        {/* BrowserRouter enables client-side routing */}
        <BrowserRouter>
          <Routes>
            {/* PUBLIC ROUTE: Login page (no auth required) */}
            <Route path="/login" element={<Login />} />

            {/* PROTECTED ROUTES: Wrapped in Layout (with nav, auth check, etc.) */}
            {/* Layout acts like middleware that checks authentication */}
            <Route path="/" element={<Layout />}>
              {/* Default route - redirect to dashboard */}
              <Route index element={<Navigate to="/dashboard" replace />} />

              {/* Main application routes */}
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="settings" element={<Settings />} />
            </Route>

            {/* CATCH-ALL: Redirect unknown routes to dashboard */}
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
