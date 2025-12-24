import { useDispatch, useSelector } from 'react-redux';
import { selectFilter, selectFilteredTasks, setFilter } from '../redux/taskSlice';
import Task from './Task';

const ListTask = () => {
  const tasks = useSelector(selectFilteredTasks);
  const currentFilter = useSelector(selectFilter);
  const dispatch = useDispatch();

  const handleFilterChange = (filter) => {
    dispatch(setFilter(filter));
  };

  return (
    <div>
      {/* Filter Buttons */}
      <div className="filter-container">
        <button
          className={`filter-btn ${currentFilter === 'all' ? 'active' : ''}`}
          onClick={() => handleFilterChange('all')}
        >
          All
        </button>
        <button
          className={`filter-btn ${currentFilter === 'done' ? 'active' : ''}`}
          onClick={() => handleFilterChange('done')}
        >
          Done
        </button>
        <button
          className={`filter-btn ${currentFilter === 'notDone' ? 'active' : ''}`}
          onClick={() => handleFilterChange('notDone')}
        >
          Not Done
        </button>
      </div>

      {/* Task List */}
      {tasks.length > 0 ? (
        <ul className="task-list">
          {tasks.map((task) => (
            <Task key={task.id} task={task} />
          ))}
        </ul>
      ) : (
        <div className="empty-state">
          <p>No tasks found. Add a new task to get started!</p>
        </div>
      )}
    </div>
  );
};

export default ListTask;
