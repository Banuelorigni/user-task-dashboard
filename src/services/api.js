// ==========================================
// SERVICE LAYER (Think: Backend API Client / Repository Pattern)
// ==========================================
// This simulates your backend API calls. In a real app, this would use fetch/axios
// to call your REST API endpoints like GET /api/users, POST /api/users, etc.

// Simulated database delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Mock data store (Think: In-memory database for demo purposes)
let mockUsers = [
  { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'User' },
  { id: 3, name: 'Bob Johnson', email: 'bob@example.com', role: 'User' },
];

let mockTasks = [
  { id: 1, title: 'Setup project', description: 'Initialize the React project', status: 'completed', userId: 1 },
  { id: 2, title: 'Create API endpoints', description: 'Build REST API for users', status: 'in-progress', userId: 1 },
  { id: 3, title: 'Write documentation', description: 'Document the API', status: 'pending', userId: 2 },
];

// ==========================================
// USER SERVICE (Think: UserRepository or UserService in backend)
// ==========================================
export const userService = {
  // GET /api/users
  async getAll() {
    await delay(500); // Simulate network latency
    return { data: mockUsers, error: null };
  },

  // GET /api/users/:id
  async getById(id) {
    await delay(300);
    const user = mockUsers.find(u => u.id === id);
    if (!user) return { data: null, error: 'User not found' };
    return { data: user, error: null };
  },

  // POST /api/users
  async create(userData) {
    await delay(400);
    const newUser = {
      id: Math.max(...mockUsers.map(u => u.id), 0) + 1,
      ...userData,
    };
    mockUsers.push(newUser);
    return { data: newUser, error: null };
  },

  // PUT /api/users/:id
  async update(id, userData) {
    await delay(400);
    const index = mockUsers.findIndex(u => u.id === id);
    if (index === -1) return { data: null, error: 'User not found' };

    mockUsers[index] = { ...mockUsers[index], ...userData };
    return { data: mockUsers[index], error: null };
  },

  // DELETE /api/users/:id
  async delete(id) {
    await delay(300);
    const index = mockUsers.findIndex(u => u.id === id);
    if (index === -1) return { data: null, error: 'User not found' };

    mockUsers.splice(index, 1);
    return { data: { success: true }, error: null };
  },
};

// ==========================================
// TASK SERVICE (Think: TaskRepository or TaskService in backend)
// ==========================================
export const taskService = {
  // GET /api/tasks
  async getAll() {
    await delay(500);
    return { data: mockTasks, error: null };
  },

  // GET /api/tasks?userId=:id (Query parameter filtering)
  async getByUserId(userId) {
    await delay(300);
    const tasks = mockTasks.filter(t => t.userId === userId);
    return { data: tasks, error: null };
  },

  // POST /api/tasks
  async create(taskData) {
    await delay(400);
    const newTask = {
      id: Math.max(...mockTasks.map(t => t.id), 0) + 1,
      ...taskData,
      status: taskData.status || 'pending',
    };
    mockTasks.push(newTask);
    return { data: newTask, error: null };
  },

  // PUT /api/tasks/:id
  async update(id, taskData) {
    await delay(400);
    const index = mockTasks.findIndex(t => t.id === id);
    if (index === -1) return { data: null, error: 'Task not found' };

    mockTasks[index] = { ...mockTasks[index], ...taskData };
    return { data: mockTasks[index], error: null };
  },

  // DELETE /api/tasks/:id
  async delete(id) {
    await delay(300);
    const index = mockTasks.findIndex(t => t.id === id);
    if (index === -1) return { data: null, error: 'Task not found' };

    mockTasks.splice(index, 1);
    return { data: { success: true }, error: null };
  },
};

// ==========================================
// AUTH SERVICE (Think: Authentication middleware/service)
// ==========================================
export const authService = {
  // POST /api/auth/login
  async login(email, password) {
    await delay(500);

    // Simplified authentication (in real app, this validates against backend)
    const user = mockUsers.find(u => u.email === email);
    if (!user) return { data: null, error: 'Invalid credentials' };

    // Return user data and token (Think: JWT token from backend)
    return {
      data: {
        user,
        token: 'mock-jwt-token-' + user.id,
      },
      error: null,
    };
  },

  // POST /api/auth/logout
  async logout() {
    await delay(200);
    return { data: { success: true }, error: null };
  },
};
