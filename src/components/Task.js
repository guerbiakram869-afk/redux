import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { deleteTask, editTask, toggleTask } from '../redux/taskSlice';

const Task = ({ task }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedDescription, setEditedDescription] = useState(task.description);
  const dispatch = useDispatch();

  const handleToggle = () => {
    dispatch(toggleTask(task.id));
  };

  const handleEdit = () => {
    setIsEditing(true);
    setEditedDescription(task.description);
  };

  const handleSave = () => {
    if (editedDescription.trim()) {
      dispatch(editTask({ id: task.id, description: editedDescription.trim() }));
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditedDescription(task.description);
  };

  const handleDelete = () => {
    dispatch(deleteTask(task.id));
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      handleCancel();
    }
  };

  return (
    <li className={`task-item ${task.isDone ? 'done' : ''}`}>
      <input
        type="checkbox"
        className="task-checkbox"
        checked={task.isDone}
        onChange={handleToggle}
      />

      {isEditing ? (
        <input
          type="text"
          className="task-edit-input"
          value={editedDescription}
          onChange={(e) => setEditedDescription(e.target.value)}
          onKeyDown={handleKeyPress}
          autoFocus
        />
      ) : (
        <span className="task-description">{task.description}</span>
      )}

      <div className="task-actions">
        {isEditing ? (
          <>
            <button className="task-btn save-btn" onClick={handleSave}>
              Save
            </button>
            <button className="task-btn cancel-btn" onClick={handleCancel}>
              Cancel
            </button>
          </>
        ) : (
          <>
            <button className="task-btn edit-btn" onClick={handleEdit}>
              Edit
            </button>
            <button className="task-btn delete-btn" onClick={handleDelete}>
              Delete
            </button>
          </>
        )}
      </div>
    </li>
  );
};

export default Task;
