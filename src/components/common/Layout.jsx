// ==========================================
// LAYOUT COMPONENT (Think: Master page template / Middleware wrapper)
// ==========================================
// This wraps all protected pages with:
// 1. Authentication check (like auth middleware)
// 2. Common navigation/header
// 3. Sidebar

import { Navigate, Outlet, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { LogOut, LayoutDashboard, Settings, Moon, Sun } from 'lucide-react';

// ==========================================
// LAYOUT (Think: Middleware + Master Template)
// ==========================================
function Layout() {
  // ACCESS GLOBAL STATE: Get auth context (like accessing session in middleware)
  const { user, logout, isAuthenticated } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();

  // GUARD: If not authenticated, redirect to login (Think: Auth middleware check)
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // HELPER: Check if current route is active (for styling)
  const isActive = (path) => location.pathname === path;

  // ==========================================
  // RENDER: Layout structure
  // ==========================================
  return (
    <div className="flex h-screen bg-gray-100 dark:bg-gray-900">
      {/* SIDEBAR NAVIGATION (Think: Shared navigation menu) */}
      <aside className="w-64 bg-white dark:bg-gray-800 shadow-md">
        <div className="p-6">
          <h1 className="text-2xl font-bold text-gray-800 dark:text-white">Dashboard</h1>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Welcome, {user?.name}</p>
        </div>

        {/* NAV LINKS (Think: Menu items / Route links) */}
        <nav className="mt-6">
          <Link
            to="/dashboard"
            className={`flex items-center px-6 py-3 transition-colors ${
              isActive('/dashboard')
                ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 border-r-4 border-blue-600 dark:border-blue-400'
                : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
            }`}
          >
            <LayoutDashboard className="w-5 h-5 mr-3" />
            Dashboard
          </Link>

          <Link
            to="/settings"
            className={`flex items-center px-6 py-3 transition-colors ${
              isActive('/settings')
                ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 border-r-4 border-blue-600 dark:border-blue-400'
                : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
            }`}
          >
            <Settings className="w-5 h-5 mr-3" />
            Settings
          </Link>
        </nav>

        {/* THEME & LOGOUT BUTTONS */}
        <div className="absolute bottom-0 w-64 border-t dark:border-gray-700">
          {/* THEME TOGGLE BUTTON */}
          <button
            onClick={toggleTheme}
            className="flex items-center w-full px-6 py-3 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          >
            {theme === 'light' ? (
              <Moon className="w-5 h-5 mr-3" />
            ) : (
              <Sun className="w-5 h-5 mr-3" />
            )}
            {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
          </button>

          {/* LOGOUT BUTTON */}
          <button
            onClick={logout}
            className="flex items-center w-full px-6 py-3 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
          >
            <LogOut className="w-5 h-5 mr-3" />
            Logout
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT AREA (Think: Template body / View rendering area) */}
      <main className="flex-1 overflow-auto">
        <div className="p-8">
          {/* OUTLET: This is where child routes render (like @yield in Laravel or ng-view) */}
          {/* Think of it as a placeholder where different page components get injected */}
          <Outlet />
        </div>
      </main>
    </div>
  );
}

export default Layout;
