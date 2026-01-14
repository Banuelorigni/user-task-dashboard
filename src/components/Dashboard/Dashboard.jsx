// ==========================================
// DASHBOARD COMPONENT (Think: Main controller / Dashboard page handler)
// ==========================================
// This is the main page that orchestrates multiple child components
// Like a controller that renders a view with multiple sections

import { useState } from 'react';
import UserList from '../Users/UserList';
import UserForm from '../Users/UserForm';
import TaskList from '../Tasks/TaskList';
import TaskForm from '../Tasks/TaskForm';
import { Users, ListTodo } from 'lucide-react';

function Dashboard() {
  // LOCAL STATE: Control which forms are visible (Think: View state / UI mode)
  const [showUserForm, setShowUserForm] = useState(false);
  const [showTaskForm, setShowTaskForm] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [editingTask, setEditingTask] = useState(null);

  // Refresh keys to trigger re-fetching after CRUD operations
  // (Think: Cache invalidation or refresh token)
  const [userRefreshKey, setUserRefreshKey] = useState(0);
  const [taskRefreshKey, setTaskRefreshKey] = useState(0);

  // ==========================================
  // EVENT HANDLERS (Think: Controller action methods)
  // ==========================================

  // USER HANDLERS
  const handleAddUser = () => {
    setEditingUser(null);
    setShowUserForm(true);
  };

  const handleEditUser = (user) => {
    setEditingUser(user);
    setShowUserForm(true);
  };

  const handleUserFormClose = () => {
    setShowUserForm(false);
    setEditingUser(null);
    setUserRefreshKey(prev => prev + 1); // Trigger refresh
  };

  // TASK HANDLERS
  const handleAddTask = () => {
    setEditingTask(null);
    setShowTaskForm(true);
  };

  const handleEditTask = (task) => {
    setEditingTask(task);
    setShowTaskForm(true);
  };

  const handleTaskFormClose = () => {
    setShowTaskForm(false);
    setEditingTask(null);
    setTaskRefreshKey(prev => prev + 1); // Trigger refresh
  };

  // ==========================================
  // RENDER: Dashboard layout with multiple sections
  // ==========================================
  return (
    <div>
      {/* PAGE HEADER */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white">Dashboard</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">Manage users and tasks</p>
      </div>

      {/* TWO-COLUMN LAYOUT (Think: Multiple widgets/sections in a view) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

        {/* ==========================================
            LEFT COLUMN: USER MANAGEMENT
            ========================================== */}
        <div>
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
            {/* SECTION HEADER */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center">
                <Users className="w-6 h-6 text-blue-600 dark:text-blue-400 mr-2" />
                <h2 className="text-xl font-semibold text-gray-800 dark:text-white">Users</h2>
              </div>
              <button
                onClick={handleAddUser}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                + Add User
              </button>
            </div>

            {/* USER LIST COMPONENT (Think: Rendering a partial view / child component) */}
            {/* PROPS: Pass data down and callbacks up (like passing data to a view) */}
            <UserList
              key={userRefreshKey} // Key forces re-mount when changed
              onEdit={handleEditUser}
              onDelete={handleUserFormClose}
            />
          </div>

          {/* CONDITIONAL RENDERING: Show form modal when needed (Think: Modal dialog) */}
          {showUserForm && (
            <UserForm
              user={editingUser}
              onClose={handleUserFormClose}
            />
          )}
        </div>

        {/* ==========================================
            RIGHT COLUMN: TASK MANAGEMENT
            ========================================== */}
        <div>
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
            {/* SECTION HEADER */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center">
                <ListTodo className="w-6 h-6 text-green-600 dark:text-green-400 mr-2" />
                <h2 className="text-xl font-semibold text-gray-800 dark:text-white">Tasks</h2>
              </div>
              <button
                onClick={handleAddTask}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                + Add Task
              </button>
            </div>

            {/* TASK LIST COMPONENT */}
            <TaskList
              key={taskRefreshKey}
              onEdit={handleEditTask}
              onDelete={handleTaskFormClose}
            />
          </div>

          {/* CONDITIONAL RENDERING: Show task form modal */}
          {showTaskForm && (
            <TaskForm
              task={editingTask}
              onClose={handleTaskFormClose}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
