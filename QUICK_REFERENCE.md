# React Quick Reference for Backend Developers

## 🎯 Core Concepts Cheat Sheet

### 1. Component Basics

```jsx
// FUNCTIONAL COMPONENT (Think: A function that returns HTML)
function MyComponent() {
  return <div>Hello World</div>;
}

// WITH PROPS (Think: Function parameters)
function Greeting({ name, age }) {
  return <div>Hello {name}, you are {age} years old</div>;
}

// Usage: <Greeting name="John" age={30} />
```

---

### 2. State Management

```jsx
import { useState } from 'react';

function Counter() {
  // DECLARE STATE (Think: private int count = 0;)
  const [count, setCount] = useState(0);

  // UPDATE STATE (Think: this.count = newValue;)
  const increment = () => setCount(count + 1);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={increment}>Increment</button>
    </div>
  );
}
```

**Backend Analogy:**
```java
class Counter {
    private int count = 0;  // Like useState(0)

    public void increment() {
        this.count++;  // Like setCount(count + 1)
    }
}
```

---

### 3. Side Effects (useEffect)

```jsx
import { useEffect } from 'react';

function UserProfile({ userId }) {
  const [user, setUser] = useState(null);

  // RUN ON MOUNT (Think: @PostConstruct or constructor logic)
  useEffect(() => {
    fetchUser(userId).then(setUser);
  }, [userId]); // Re-run when userId changes

  return <div>{user?.name}</div>;
}
```

**When useEffect runs:**
- `[]` - Once on mount (like init method)
- `[dep]` - When dependency changes (like a watcher)
- No array - After every render (rarely used)

**Backend Analogy:**
```python
class UserProfile:
    def __init__(self, user_id):
        self.user_id = user_id
        self.load_user()  # Like useEffect on mount

    def load_user(self):
        self.user = fetch_user(self.user_id)
```

---

### 4. Props: Data Down, Events Up

```jsx
// PARENT COMPONENT (Think: Controller)
function Dashboard() {
  const [users, setUsers] = useState([]);

  const handleUserAdded = (newUser) => {
    setUsers([...users, newUser]);
  };

  // Pass data DOWN, callbacks UP
  return <UserForm onSubmit={handleUserAdded} />;
}

// CHILD COMPONENT (Think: View/Partial)
function UserForm({ onSubmit }) {
  const [name, setName] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ name }); // Call parent's callback (event UP)
  };

  return (
    <form onSubmit={handleSubmit}>
      <input value={name} onChange={(e) => setName(e.target.value)} />
      <button type="submit">Add User</button>
    </form>
  );
}
```

**Backend Analogy:**
```typescript
// Parent (Controller)
class DashboardController {
    users: User[] = [];

    handleUserAdded(newUser: User) {
        this.users.push(newUser);
    }

    render() {
        return new UserForm(this.handleUserAdded); // Pass callback
    }
}

// Child (View)
class UserForm {
    constructor(private onSubmit: (user: User) => void) {}

    submit(user: User) {
        this.onSubmit(user); // Call parent callback
    }
}
```

---

### 5. Conditional Rendering

```jsx
function UserList({ users, loading, error }) {
  // LOADING STATE
  if (loading) return <div>Loading...</div>;

  // ERROR STATE
  if (error) return <div>Error: {error}</div>;

  // EMPTY STATE
  if (users.length === 0) return <div>No users found</div>;

  // SUCCESS STATE
  return (
    <ul>
      {users.map(user => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}
```

**Backend Analogy:**
```php
// PHP
function renderUserList($users, $loading, $error) {
    if ($loading) return view('loading');
    if ($error) return view('error', ['error' => $error]);
    if (empty($users)) return view('empty');
    return view('users.list', ['users' => $users]);
}
```

---

### 6. Lists and Keys

```jsx
function TodoList({ todos }) {
  return (
    <ul>
      {/* KEY is required for React to track items (like primary key) */}
      {todos.map(todo => (
        <li key={todo.id}>
          {todo.title}
        </li>
      ))}
    </ul>
  );
}
```

**Why keys matter:**
- React uses keys to identify which items changed
- Like database primary keys for tracking records
- Never use array index as key (unless list never changes)

---

### 7. Forms and Controlled Inputs

```jsx
function LoginForm() {
  // FORM STATE (Think: DTO or form model)
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  // HANDLE INPUT CHANGE (Think: Model binding)
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value  // Update specific field
    }));
  };

  // HANDLE SUBMIT (Think: POST handler)
  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevent page reload
    await api.login(formData);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        name="email"
        value={formData.email}
        onChange={handleChange}
      />
      <input
        name="password"
        type="password"
        value={formData.password}
        onChange={handleChange}
      />
      <button type="submit">Login</button>
    </form>
  );
}
```

**Backend Analogy:**
```csharp
// C# ASP.NET
public class LoginForm {
    public string Email { get; set; }
    public string Password { get; set; }
}

[HttpPost]
public async Task<IActionResult> Login(LoginForm form) {
    await authService.Login(form);
    return RedirectToAction("Dashboard");
}
```

---

### 8. Context API (Global State)

```jsx
// CREATE CONTEXT (Think: Define service interface)
const ThemeContext = createContext();

// PROVIDER (Think: Service implementation / DI container)
function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// CONSUMER (Think: Inject service)
function ThemedButton() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <button onClick={toggleTheme}>
      Current theme: {theme}
    </button>
  );
}

// APP SETUP
function App() {
  return (
    <ThemeProvider>
      <ThemedButton />
    </ThemeProvider>
  );
}
```

**Backend Analogy:**
```java
// Spring Boot DI
@Service
public class ThemeService {
    private String theme = "light";

    public void toggleTheme() {
        theme = theme.equals("light") ? "dark" : "light";
    }
}

@Controller
public class ButtonController {
    @Autowired
    private ThemeService themeService; // Like useContext

    public void handleClick() {
        themeService.toggleTheme();
    }
}
```

---

### 9. Custom Hooks (Reusable Logic)

```jsx
// CUSTOM HOOK (Think: Utility function or base class)
function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : initialValue;
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
}

// USAGE (Think: Extending a base class or using a utility)
function Settings() {
  const [theme, setTheme] = useLocalStorage('theme', 'light');

  return (
    <button onClick={() => setTheme('dark')}>
      Current: {theme}
    </button>
  );
}
```

**Backend Analogy:**
```python
# Python mixin or utility
class LocalStorageMixin:
    def get_stored_value(self, key, default):
        return storage.get(key, default)

    def set_stored_value(self, key, value):
        storage.set(key, value)

class Settings(LocalStorageMixin):
    def __init__(self):
        self.theme = self.get_stored_value('theme', 'light')
```

---

### 10. Async Data Fetching Pattern

```jsx
function UserList() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        const response = await fetch('/api/users');
        const json = await response.json();
        setData(json);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <ul>
      {data.map(user => <li key={user.id}>{user.name}</li>)}
    </ul>
  );
}
```

**Backend Analogy:**
```ruby
# Ruby on Rails
class UsersController < ApplicationController
  def index
    begin
      @users = User.all  # Like fetch('/api/users')
      render json: @users
    rescue => e
      render json: { error: e.message }, status: :internal_server_error
    end
  end
end
```

---

## 🎯 Common Patterns

### Pattern 1: Lifting State Up
When two components need to share state, move it to their common parent.

```jsx
// BEFORE: State in child (can't share)
function ComponentA() {
  const [count, setCount] = useState(0);
  return <div>{count}</div>;
}

// AFTER: State in parent (can share)
function Parent() {
  const [count, setCount] = useState(0); // Lifted up

  return (
    <>
      <ComponentA count={count} />
      <ComponentB count={count} />
    </>
  );
}
```

### Pattern 2: Composition
Build complex UIs by composing smaller components.

```jsx
function Card({ title, children }) {
  return (
    <div className="card">
      <h2>{title}</h2>
      <div>{children}</div>
    </div>
  );
}

// Usage
<Card title="User Profile">
  <UserAvatar />
  <UserInfo />
</Card>
```

### Pattern 3: Render Props
Pass a function as a prop to customize rendering.

```jsx
function DataFetcher({ url, render }) {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch(url).then(r => r.json()).then(setData);
  }, [url]);

  return render(data);
}

// Usage
<DataFetcher
  url="/api/users"
  render={(users) => <UserList users={users} />}
/>
```

---

## 🚨 Common Mistakes

### ❌ Mutating State Directly
```jsx
// WRONG
const [users, setUsers] = useState([]);
users.push(newUser); // Don't mutate directly!

// CORRECT
setUsers([...users, newUser]); // Create new array
```

### ❌ Missing Dependencies in useEffect
```jsx
// WRONG
useEffect(() => {
  fetchUser(userId); // userId is used but not in deps
}, []); // Missing userId

// CORRECT
useEffect(() => {
  fetchUser(userId);
}, [userId]); // Include all dependencies
```

### ❌ Using Index as Key
```jsx
// WRONG (causes bugs when list changes)
{items.map((item, index) => <div key={index}>{item}</div>)}

// CORRECT (use unique ID)
{items.map(item => <div key={item.id}>{item.name}</div>)}
```

---

## 📚 Quick Reference Table

| React Concept | Backend Equivalent |
|--------------|-------------------|
| Component | Controller + View |
| Props | Method parameters / DTOs |
| State | Instance variables / DB state |
| useEffect | Lifecycle hooks / Event listeners |
| Context | Dependency Injection / Session |
| Custom Hook | Utility function / Base class |
| Router | Express routes / MVC routes |
| Service Layer | Repository / API client |
| useState | Class field / Property |
| useCallback | Memoized method |
| useMemo | Cached computed value |

---

**Remember:** React is just JavaScript with a component-based architecture. If you understand OOP and MVC, you already understand React - it's just expressed differently!
