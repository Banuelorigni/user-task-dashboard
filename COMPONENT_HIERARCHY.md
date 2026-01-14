# 🎨 Visual Component Hierarchy

This document shows how components are structured and communicate in the application.

---

## 🏗️ Application Architecture

```
┌─────────────────────────────────────────────────────────┐
│                     index.html                          │
│                  (HTML Entry Point)                     │
└─────────────────────┬───────────────────────────────────┘
                      │
                      ▼
┌─────────────────────────────────────────────────────────┐
│                    main.jsx                             │
│              (React DOM Rendering)                      │
│              ReactDOM.render(<App />)                   │
└─────────────────────┬───────────────────────────────────┘
                      │
                      ▼
┌─────────────────────────────────────────────────────────┐
│                     App.jsx                             │
│                 (Root Component)                        │
│  ┌───────────────────────────────────────────────────┐ │
│  │          <AuthProvider>                           │ │
│  │     (Global Auth State - Context API)             │ │
│  │  ┌─────────────────────────────────────────────┐  │ │
│  │  │        <BrowserRouter>                      │  │ │
│  │  │       (Routing Container)                   │  │ │
│  │  │                                             │  │ │
│  │  │    Routes:                                  │  │ │
│  │  │    /login    → Login.jsx                    │  │ │
│  │  │    /         → Layout.jsx (Protected)       │  │ │
│  │  │    /dashboard → Dashboard.jsx               │  │ │
│  │  │    /settings  → Settings.jsx                │  │ │
│  │  └─────────────────────────────────────────────┘  │ │
│  └───────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────┘
```

---

## 📱 Page Component Trees

### 1. Login Page (`/login`)

```
Login.jsx
├── Uses: useAuth() hook (from AuthContext)
├── State: email, password (local state)
└── Actions:
    └── handleSubmit() → calls login() from AuthContext
                       → redirects to /dashboard on success
```

**Backend Analogy:**
```
LoginController
├── Accesses: AuthService (injected)
├── Data: LoginDTO { email, password }
└── Actions:
    └── POST /login → authenticates user
                    → creates session
                    → redirects to dashboard
```

---

### 2. Dashboard Page (`/dashboard`)

```
Layout.jsx (Master Template)
├── Uses: useAuth() → gets current user
├── Auth Guard: Redirects to /login if not authenticated
├── Components:
│   ├── Sidebar Navigation
│   │   ├── Dashboard link
│   │   ├── Settings link
│   │   └── Logout button
│   └── <Outlet /> → Renders child routes
│
└─── Dashboard.jsx (Main Dashboard)
     ├── State (local):
     │   ├── showUserForm (boolean)
     │   ├── showTaskForm (boolean)
     │   ├── editingUser (User | null)
     │   ├── editingTask (Task | null)
     │   ├── userRefreshKey (number)
     │   └── taskRefreshKey (number)
     │
     ├── Left Column: USERS
     │   ├── UserList Component
     │   │   ├── Uses: useFetch(userService.getAll)
     │   │   ├── Uses: useMutation(userService.delete)
     │   │   ├── Props from parent:
     │   │   │   ├── onEdit: (user) => void
     │   │   │   └── onDelete: () => void
     │   │   ├── State (from hook):
     │   │   │   ├── users: User[]
     │   │   │   ├── loading: boolean
     │   │   │   └── error: string | null
     │   │   └── Renders:
     │   │       ├── Loading spinner (if loading)
     │   │       ├── Error message (if error)
     │   │       ├── Empty state (if no users)
     │   │       └── User cards with Edit/Delete buttons
     │   │
     │   └── UserForm Component (conditional)
     │       ├── Rendered when: showUserForm === true
     │       ├── Uses: useMutation(userService.create/update)
     │       ├── Props from parent:
     │       │   ├── user: User | null (null = create mode)
     │       │   └── onClose: () => void
     │       ├── State (local):
     │       │   └── formData: { name, email, role }
     │       └── Actions:
     │           ├── handleChange() → updates formData
     │           └── handleSubmit() → saves user → calls onClose()
     │
     └── Right Column: TASKS
         ├── TaskList Component
         │   ├── Uses: useFetch(taskService.getAll)
         │   ├── Uses: useMutation(taskService.delete)
         │   ├── Props from parent:
         │   │   ├── onEdit: (task) => void
         │   │   └── onDelete: () => void
         │   ├── State (from hook):
         │   │   ├── tasks: Task[]
         │   │   ├── loading: boolean
         │   │   └── error: string | null
         │   └── Renders:
         │       ├── Loading spinner (if loading)
         │       ├── Error message (if error)
         │       ├── Empty state (if no tasks)
         │       └── Task cards with status badges & Edit/Delete buttons
         │
         └── TaskForm Component (conditional)
             ├── Rendered when: showTaskForm === true
             ├── Uses: useFetch(userService.getAll) → for user dropdown
             ├── Uses: useMutation(taskService.create/update)
             ├── Props from parent:
             │   ├── task: Task | null (null = create mode)
             │   └── onClose: () => void
             ├── State (local):
             │   └── formData: { title, description, status, userId }
             └── Actions:
                 ├── handleChange() → updates formData
                 └── handleSubmit() → saves task → calls onClose()
```

**Backend Analogy:**
```
DashboardController
├── Middleware: requireAuth (like Layout auth guard)
├── Dependencies: UserService, TaskService (like hooks)
└── Actions:
    ├── GET /dashboard → renders view with users & tasks
    ├── POST /users → creates user → refreshes list
    ├── PUT /users/:id → updates user → refreshes list
    ├── DELETE /users/:id → deletes user → refreshes list
    ├── POST /tasks → creates task → refreshes list
    ├── PUT /tasks/:id → updates task → refreshes list
    └── DELETE /tasks/:id → deletes task → refreshes list
```

---

### 3. Settings Page (`/settings`)

```
Layout.jsx
└─── Settings.jsx
     ├── Uses: useAuth() → gets current user
     ├── State: None (just displays data)
     └── Renders:
         ├── Profile information (from user context)
         │   ├── Name
         │   ├── Email
         │   ├── Role
         │   └── Member since
         └── Preferences
             ├── Email notifications toggle
             └── Dark mode toggle
```

**Backend Analogy:**
```
SettingsController
├── Middleware: requireAuth
├── Dependency: SessionService (like useAuth context)
└── Actions:
    └── GET /settings → displays user profile from session
```

---

## 🔄 Data Flow Patterns

### Pattern 1: Data Down (Props)

```
Dashboard (parent)
    │
    │ Props: { onEdit, onDelete }
    ▼
UserList (child)
    │
    │ Event: User clicks Edit button
    ▼
onEdit(user) → Callback to parent
    │
    ▼
Dashboard updates state
    │
    ▼
UserForm appears with user data
```

**Code Example:**
```jsx
// Parent (Dashboard)
function Dashboard() {
  const handleEditUser = (user) => {
    setEditingUser(user);
    setShowUserForm(true);
  };

  return <UserList onEdit={handleEditUser} />;
}

// Child (UserList)
function UserList({ onEdit }) {
  return (
    <button onClick={() => onEdit(user)}>
      Edit
    </button>
  );
}
```

---

### Pattern 2: State Lifting

```
Dashboard (common parent)
├── State: userRefreshKey
│
├─── UserList (child 1)
│    └── Watches: userRefreshKey (via key prop)
│
└─── UserForm (child 2)
     └── Updates: userRefreshKey (via onClose callback)
```

**Flow:**
1. UserForm saves a new user
2. UserForm calls `onClose()` callback
3. Dashboard increments `userRefreshKey`
4. UserList re-mounts (key changed)
5. UserList fetches fresh data

---

### Pattern 3: Global State (Context)

```
App.jsx
└── <AuthProvider>
    ├── Provides: { user, login, logout, isAuthenticated }
    │
    ├─── Layout.jsx
    │    └── Uses: useAuth() → gets user, logout
    │
    ├─── Login.jsx
    │    └── Uses: useAuth() → calls login()
    │
    └─── Settings.jsx
         └── Uses: useAuth() → gets user data
```

**No prop drilling needed!** Any component can access auth state.

---

## 🎯 Component Communication Methods

### 1. Props (Parent → Child)
```jsx
// Parent passes data to child
<UserList users={users} onEdit={handleEdit} />

// Child receives and uses
function UserList({ users, onEdit }) { ... }
```

### 2. Callbacks (Child → Parent)
```jsx
// Parent provides callback
<UserForm onClose={handleClose} />

// Child calls callback when needed
function UserForm({ onClose }) {
  const handleSubmit = () => {
    // ... save logic
    onClose(); // Notify parent
  };
}
```

### 3. Context (Global Access)
```jsx
// Any component can access without prop drilling
function AnyComponent() {
  const { user, logout } = useAuth();
  return <button onClick={logout}>Logout {user.name}</button>;
}
```

### 4. Custom Hooks (Shared Logic)
```jsx
// Multiple components can use same hook
function ComponentA() {
  const { data, loading } = useFetch(api.getUsers);
}

function ComponentB() {
  const { data, loading } = useFetch(api.getTasks);
}
```

---

## 📊 Service Layer Integration

```
Components
    │
    │ Use custom hooks
    ▼
Custom Hooks (useFetch, useMutation)
    │
    │ Call service methods
    ▼
Service Layer (api.js)
    │
    │ userService.getAll()
    │ userService.create(data)
    │ taskService.getAll()
    │ etc.
    ▼
Mock Data (mockUsers, mockTasks)
    │
    │ In production, this would be:
    ▼
Real Backend API (fetch/axios)
    │
    ▼
Database
```

**Backend Analogy:**
```
Controllers/Handlers
    ▼
Service Layer
    ▼
Repository/DAO
    ▼
Database
```

---

## 🎨 Visual Component Relationships

```
┌─────────────────────────────────────────────────┐
│              AuthProvider (Context)             │ ← Global State
│         (Wraps entire application)              │
└─────────────────────────────────────────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────────┐
│              BrowserRouter                      │ ← Routing
└─────────────────────────────────────────────────┘
           │                  │
           │                  │
    ┌──────┴──────┐    ┌──────┴──────────┐
    │             │    │                 │
    ▼             ▼    ▼                 ▼
┌────────┐  ┌─────────────────┐   ┌──────────┐
│ Login  │  │     Layout      │   │ Settings │
└────────┘  │  (Auth Guard)   │   └──────────┘
            └─────────────────┘
                    │
                    ▼
            ┌──────────────┐
            │  Dashboard   │
            └──────────────┘
                │       │
        ┌───────┘       └───────┐
        │                       │
        ▼                       ▼
┌──────────────┐        ┌──────────────┐
│  UserList    │        │  TaskList    │
│  UserForm    │        │  TaskForm    │
└──────────────┘        └──────────────┘
        │                       │
        ▼                       ▼
┌─────────────────────────────────────┐
│        Service Layer (api.js)       │ ← API Calls
│   userService  |  taskService       │
└─────────────────────────────────────┘
```

---

## 🚀 Summary

**Key Architectural Patterns:**

1. **Component Hierarchy** - Like MVC, but components combine view + controller logic
2. **Props Down, Events Up** - Data flows down via props, actions flow up via callbacks
3. **State Lifting** - Shared state lives in common parent component
4. **Global State (Context)** - App-wide data accessible without prop drilling
5. **Custom Hooks** - Reusable logic extracted into functions
6. **Service Layer** - Abstraction for API calls (like backend repositories)

**Think of it as:**
- Components = Controllers + Views (combined)
- Props = Method parameters
- State = Instance variables
- Context = Session/DI container
- Hooks = Utility functions/Base classes
- Services = Repositories/DAOs

Every React pattern has a backend equivalent - you already understand these concepts! 🎉
