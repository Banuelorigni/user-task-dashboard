// ==========================================
// USER LIST COMPONENT (Think: Data table view / List endpoint handler)
// ==========================================
// This component demonstrates:
// 1. Data fetching with loading/error states
// 2. Displaying lists
// 3. CRUD operation triggers
// 4. Props passing (data down, events up)

import { useFetch, useMutation } from '../../hooks/useFetch';
import { userService } from '../../services/api';
import { Edit2, Trash2, Loader } from 'lucide-react';

// ==========================================
// PROPS (Think: Method parameters / Data Transfer Object)
// ==========================================
// onEdit: Callback function passed from parent (Think: Event handler reference)
// onDelete: Callback to notify parent when deletion succeeds

function UserList({ onEdit, onDelete }) {
  // ==========================================
  // DATA FETCHING (Think: GET /api/users request)
  // ==========================================
  // Custom hook handles: loading state, error handling, data storage
  const { data: users, loading, error, refetch } = useFetch(userService.getAll);

  // MUTATION HOOK: For delete operation (Think: DELETE /api/users/:id)
  const { mutate: deleteUser, loading: deleting } = useMutation(userService.delete);

  // ==========================================
  // EVENT HANDLER: Delete user (Think: Delete controller action)
  // ==========================================
  const handleDelete = async (userId) => {
    // Confirm with user (Think: Validation or confirmation dialog)
    if (!window.confirm('Are you sure you want to delete this user?')) {
      return;
    }

    // Execute delete mutation (Think: Call service method)
    const result = await deleteUser(userId);

    if (result.success) {
      // Refresh the list after deletion (Think: Re-query database)
      refetch();
      // Notify parent component (Think: Trigger callback / emit event)
      onDelete?.();
    }
  };

  // ==========================================
  // LOADING STATE (Think: Show spinner during API call)
  // ==========================================
  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader className="w-8 h-8 animate-spin text-blue-600 dark:text-blue-400" />
        <span className="ml-3 text-gray-600 dark:text-gray-400">Loading users...</span>
      </div>
    );
  }

  // ==========================================
  // ERROR STATE (Think: Show error message if API fails)
  // ==========================================
  if (error) {
    return (
      <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
        <p className="text-red-700 dark:text-red-400">Error: {error}</p>
        <button
          onClick={refetch}
          className="mt-2 text-sm text-red-600 dark:text-red-400 hover:text-red-800 dark:hover:text-red-300 underline"
        >
          Try again
        </button>
      </div>
    );
  }

  // ==========================================
  // EMPTY STATE (Think: No records found)
  // ==========================================
  if (!users || users.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500 dark:text-gray-400">
        <p>No users found. Click "Add User" to create one.</p>
      </div>
    );
  }

  // ==========================================
  // SUCCESS STATE: Render user list (Think: Display query results)
  // ==========================================
  return (
    <div className="space-y-3">
      {/* MAP OVER DATA: Render each user (Think: foreach loop in template) */}
      {users.map((user) => (
        <div
          key={user.id} // Unique key for React rendering (Think: primary key)
          className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
        >
          {/* USER INFO (Think: Display DTO/Entity properties) */}
          <div className="flex-1">
            <h3 className="font-semibold text-gray-800 dark:text-white">{user.name}</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">{user.email}</p>
            <span className="inline-block mt-1 px-2 py-1 text-xs bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-300 rounded">
              {user.role}
            </span>
          </div>

          {/* ACTION BUTTONS (Think: Edit/Delete links or buttons) */}
          <div className="flex gap-2">
            {/* EDIT BUTTON: Triggers onEdit callback (Think: Pass data up to parent) */}
            <button
              onClick={() => onEdit(user)} // Pass user data to parent
              className="p-2 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded transition-colors"
              title="Edit user"
            >
              <Edit2 className="w-4 h-4" />
            </button>

            {/* DELETE BUTTON: Triggers delete mutation */}
            <button
              onClick={() => handleDelete(user.id)}
              disabled={deleting} // Disable during deletion
              className="p-2 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded transition-colors disabled:opacity-50"
              title="Delete user"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default UserList;
