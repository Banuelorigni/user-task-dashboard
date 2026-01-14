// ==========================================
// USER FORM COMPONENT (Think: Create/Edit form / POST/PUT endpoint handler)
// ==========================================
// This component demonstrates:
// 1. Form state management
// 2. Controlled inputs (two-way binding)
// 3. Form submission (POST/PUT requests)
// 4. Validation and error handling
// 5. Modal dialog pattern

import { useState, useEffect } from 'react';
import { useMutation } from '../../hooks/useMutation';
import { userService } from '../../services/api';
import { X, Save, Loader } from 'lucide-react';

// ==========================================
// PROPS (Think: Component parameters / Input DTO)
// ==========================================
// user: Existing user for editing (null for create mode)
// onClose: Callback when form is closed or submitted

function UserForm({ user, onClose }) {
  // Determine if we're creating or editing (Think: Check if ID exists)
  const isEditMode = !!user;

  // ==========================================
  // FORM STATE (Think: Form data / Request body DTO)
  // ==========================================
  // Each input field has its own state (Think: Model binding)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: 'User',
  });

  // MUTATION HOOK: For create or update (Think: Service method for POST/PUT)
  const { mutate, loading, error } = useMutation(
    isEditMode ? userService.update : userService.create
  );

  // ==========================================
  // LIFECYCLE: Initialize form with existing data (Think: Load entity for editing)
  // ==========================================
  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name,
        email: user.email,
        role: user.role,
      });
    }
  }, [user]); // Re-run when user prop changes

  // ==========================================
  // EVENT HANDLERS
  // ==========================================

  // HANDLE INPUT CHANGE (Think: Update model on input change)
  // This pattern handles all form fields dynamically
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value, // Update specific field (Think: DTO property setter)
    }));
  };

  // HANDLE FORM SUBMIT (Think: POST /api/users or PUT /api/users/:id handler)
  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevent default form submission (page reload)

    // CLIENT-SIDE VALIDATION (Think: DTO validation)
    if (!formData.name.trim() || !formData.email.trim()) {
      alert('Name and email are required');
      return;
    }

    // EXECUTE MUTATION (Think: Call service method with DTO)
    const result = isEditMode
      ? await mutate(user.id, formData) // PUT /api/users/:id
      : await mutate(formData);          // POST /api/users

    // On success, close form and refresh parent list
    if (result.success) {
      onClose(); // Trigger parent callback (Think: Return to list view)
    }
  };

  // ==========================================
  // RENDER: Modal form dialog (Think: Form view)
  // ==========================================
  return (
    // MODAL BACKDROP (Think: Overlay dialog)
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl w-full max-w-md p-6">
        {/* MODAL HEADER */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
            {isEditMode ? 'Edit User' : 'Add New User'}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* ERROR MESSAGE (Think: Validation errors or API errors) */}
        {error && (
          <div className="mb-4 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400 rounded">
            {error}
          </div>
        )}

        {/* FORM (Think: HTML form submitting to API endpoint) */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* NAME INPUT (Think: DTO field / Form field) */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Name *
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange} // Two-way binding (Think: v-model or ng-model)
              required
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="John Doe"
            />
          </div>

          {/* EMAIL INPUT */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Email *
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="john@example.com"
            />
          </div>

          {/* ROLE SELECT (Think: Dropdown / Enum field) */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Role
            </label>
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="User">User</option>
              <option value="Admin">Admin</option>
              <option value="Manager">Manager</option>
            </select>
          </div>

          {/* FORM ACTIONS (Think: Submit/Cancel buttons) */}
          <div className="flex gap-3 mt-6">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading} // Disable during API call (Think: Prevent double-submit)
              className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center"
            >
              {loading ? (
                <>
                  <Loader className="w-4 h-4 animate-spin mr-2" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="w-4 h-4 mr-2" />
                  {isEditMode ? 'Update' : 'Create'}
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default UserForm;
