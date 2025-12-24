import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  tasks: [],
  filter: 'all', // 'all', 'done', 'notDone'
};

const taskSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    // Add a new task
    addTask: (state, action) => {
      const newTask = {
        id: Date.now(),
        description: action.payload,
        isDone: false,
      };
      state.tasks.push(newTask);
    },

    // Toggle task done status
    toggleTask: (state, action) => {
      const task = state.tasks.find((task) => task.id === action.payload);
      if (task) {
        task.isDone = !task.isDone;
      }
    },

    // Edit task description
    editTask: (state, action) => {
      const { id, description } = action.payload;
      const task = state.tasks.find((task) => task.id === id);
      if (task) {
        task.description = description;
      }
    },

    // Delete a task
    deleteTask: (state, action) => {
      state.tasks = state.tasks.filter((task) => task.id !== action.payload);
    },

    // Set filter
    setFilter: (state, action) => {
      state.filter = action.payload;
    },
  },
});

// Export actions
export const { addTask, toggleTask, editTask, deleteTask, setFilter } = taskSlice.actions;

// Selectors
export const selectAllTasks = (state) => state.tasks.tasks;
export const selectFilter = (state) => state.tasks.filter;
export const selectFilteredTasks = (state) => {
  const { tasks, filter } = state.tasks;
  
  switch (filter) {
    case 'done':
      return tasks.filter((task) => task.isDone);
    case 'notDone':
      return tasks.filter((task) => !task.isDone);
    default:
      return tasks;
  }
};

export default taskSlice.reducer;
