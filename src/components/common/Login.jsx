// ==========================================
// LOGIN COMPONENT (Think: Authentication form / Login endpoint handler)
// ==========================================
// This handles user authentication - like a login controller

import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { LogIn } from 'lucide-react';

function Login() {
  // ACCESS GLOBAL STATE: Get auth context
  const { login, isAuthenticated, loading, error } = useAuth();

  // LOCAL STATE: Form data (Think: Request body / DTO)
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // If already authenticated, redirect to dashboard (Think: Redirect if session exists)
  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  // ==========================================
  // EVENT HANDLER: Form submission (Think: POST /api/auth/login handler)
  // ==========================================
  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevent default form submission (page reload)

    // Call login method from auth context (Think: Calling authentication service)
    await login(email, password);
  };

  // ==========================================
  // RENDER: Login form UI
  // ==========================================
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-500 to-purple-600 dark:from-blue-900 dark:to-purple-900">
      <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-2xl w-full max-w-md">
        {/* HEADER */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-full mb-4">
            <LogIn className="w-8 h-8 text-blue-600 dark:text-blue-400" />
          </div>
          <h2 className="text-3xl font-bold text-gray-800 dark:text-white">Welcome Back</h2>
          <p className="text-gray-600 dark:text-gray-400 mt-2">Sign in to access your dashboard</p>
        </div>

        {/* ERROR MESSAGE (Think: Validation error or API error response) */}
        {error && (
          <div className="mb-4 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400 rounded">
            {error}
          </div>
        )}

        {/* LOGIN FORM (Think: HTML form submitting to /login endpoint) */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* EMAIL INPUT (Think: DTO field) */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)} // Update state on change (Think: Binding to model)
              required
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="john@example.com"
            />
          </div>

          {/* PASSWORD INPUT */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="••••••••"
            />
          </div>

          {/* SUBMIT BUTTON (Think: Form submit trigger) */}
          <button
            type="submit"
            disabled={loading} // Disable during API call (Think: Prevent double-submit)
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        {/* DEMO CREDENTIALS HINT */}
        <div className="mt-6 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
          <p className="text-xs text-gray-600 dark:text-gray-400 mb-2">
            <strong>Demo Credentials:</strong>
          </p>
          <p className="text-xs text-gray-600 dark:text-gray-400">Email: john@example.com</p>
          <p className="text-xs text-gray-600 dark:text-gray-400">Password: (any password works)</p>
        </div>
      </div>
    </div>
  );
}

export default Login;
