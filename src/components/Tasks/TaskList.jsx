// ==========================================
// TASK LIST COMPONENT (Think: Task data table view)
// ==========================================
// Similar pattern to UserList but with task-specific logic

import { useFetch, useMutation } from '../../hooks/useFetch';
import { taskService } from '../../services/api';
import { Edit2, Trash2, Loader, CheckCircle2, Clock, AlertCircle } from 'lucide-react';

function TaskList({ onEdit, onDelete }) {
  // DATA FETCHING (Think: GET /api/tasks)
  const { data: tasks, loading, error, refetch } = useFetch(taskService.getAll);

  // DELETE MUTATION (Think: DELETE /api/tasks/:id)
  const { mutate: deleteTask, loading: deleting } = useMutation(taskService.delete);

  // EVENT HANDLER: Delete task
  const handleDelete = async (taskId) => {
    if (!window.confirm('Are you sure you want to delete this task?')) {
      return;
    }

    const result = await deleteTask(taskId);

    if (result.success) {
      refetch();
      onDelete?.();
    }
  };

  // HELPER: Get status badge styling (Think: View helper / Status formatter)
  const getStatusBadge = (status) => {
    const styles = {
      completed: { bg: 'bg-green-100 dark:bg-green-900', text: 'text-green-800 dark:text-green-300', icon: CheckCircle2 },
      'in-progress': { bg: 'bg-yellow-100 dark:bg-yellow-900', text: 'text-yellow-800 dark:text-yellow-300', icon: Clock },
      pending: { bg: 'bg-gray-100 dark:bg-gray-700', text: 'text-gray-800 dark:text-gray-300', icon: AlertCircle },
    };

    const style = styles[status] || styles.pending;
    const Icon = style.icon;

    return (
      <span className={`inline-flex items-center px-2 py-1 text-xs ${style.bg} ${style.text} rounded`}>
        <Icon className="w-3 h-3 mr-1" />
        {status}
      </span>
    );
  };

  // LOADING STATE
  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader className="w-8 h-8 animate-spin text-green-600 dark:text-green-400" />
        <span className="ml-3 text-gray-600 dark:text-gray-400">Loading tasks...</span>
      </div>
    );
  }

  // ERROR STATE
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

  // EMPTY STATE
  if (!tasks || tasks.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500 dark:text-gray-400">
        <p>No tasks found. Click "Add Task" to create one.</p>
      </div>
    );
  }

  // RENDER TASK LIST
  return (
    <div className="space-y-3">
      {tasks.map((task) => (
        <div
          key={task.id}
          className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
        >
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h3 className="font-semibold text-gray-800 dark:text-white">{task.title}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{task.description}</p>
              <div className="mt-2">
                {getStatusBadge(task.status)}
              </div>
            </div>

            {/* ACTION BUTTONS */}
            <div className="flex gap-2 ml-4">
              <button
                onClick={() => onEdit(task)}
                className="p-2 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded transition-colors"
                title="Edit task"
              >
                <Edit2 className="w-4 h-4" />
              </button>
              <button
                onClick={() => handleDelete(task.id)}
                disabled={deleting}
                className="p-2 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded transition-colors disabled:opacity-50"
                title="Delete task"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default TaskList;
