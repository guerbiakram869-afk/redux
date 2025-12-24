# Redux ToDo Application

A simple and elegant ToDo application built with React and Redux Toolkit for state management.

## Features

- ✅ **Add Tasks** - Create new tasks with descriptions
- ✅ **Toggle Status** - Mark tasks as done or not done
- ✅ **Filter Tasks** - Filter by All, Done, or Not Done
- ✅ **Edit Tasks** - Modify task descriptions inline
- ✅ **Delete Tasks** - Remove tasks from the list

## Task Structure

Each task contains the following attributes:

| Attribute | Type | Description |
|-----------|------|-------------|
| `id` | Number | Unique identifier (timestamp) |
| `description` | String | Task description text |
| `isDone` | Boolean | Completion status |

## Project Structure

```
src/
├── components/
│   ├── AddTask.js      # Form component to add new tasks
│   ├── ListTask.js     # Displays filtered list of tasks
│   └── Task.js         # Individual task item component
├── redux/
│   ├── store.js        # Redux store configuration
│   └── taskSlice.js    # Redux slice with actions & reducers
├── App.js              # Main application component
├── index.js            # Entry point with Redux Provider
└── index.css           # Application styles
```

## Redux State Management

### Actions

- `addTask(description)` - Add a new task
- `toggleTask(id)` - Toggle task done status
- `editTask({ id, description })` - Update task description
- `deleteTask(id)` - Remove a task
- `setFilter(filter)` - Set filter ('all', 'done', 'notDone')

### Selectors

- `selectAllTasks` - Get all tasks
- `selectFilter` - Get current filter
- `selectFilteredTasks` - Get filtered tasks based on current filter

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

## Usage

Start the development server:

```bash
npm start
```

The app will open at [http://localhost:3000](http://localhost:3000)

## Technologies Used

- React 18
- Redux Toolkit
- React-Redux

## License

MIT
