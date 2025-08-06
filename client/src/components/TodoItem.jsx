import { useState } from 'react';
import toast from 'react-hot-toast';

const TodoItem = ({ todo, onUpdate, onDelete }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [newTitle, setNewTitle] = useState(todo.title);

  const handleUpdate = () => {
    if (newTitle.trim() === '') {
      toast.error('Title cannot be empty');
      return;
    }
    onUpdate(todo._id, { title: newTitle });
    setIsEditing(false);
  };

  return (
    <div className="bg-gray-800 p-4 rounded-lg shadow-md flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      {isEditing ? (
        <div className="flex-grow flex items-center gap-2">
          <input
            type="text"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            className="w-full bg-gray-700 border border-gray-600 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-cyan-500"
          />
          <button
            onClick={handleUpdate}
            className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-3 rounded transition duration-200"
          >
            Save
          </button>
          <button
            onClick={() => setIsEditing(false)}
            className="bg-gray-600 hover:bg-gray-700 text-white font-bold py-2 px-3 rounded transition duration-200"
          >
            Cancel
          </button>
        </div>
      ) : (
        <div className="flex-grow">
          <h3 className="text-xl font-semibold text-cyan-400">{todo.title}</h3>
          <p className="text-gray-400 mt-1">{todo.description}</p>
        </div>
      )}

      {!isEditing && (
        <div className="flex items-center space-x-2 flex-shrink-0">
          <button
            onClick={() => setIsEditing(true)}
            className="bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-2 px-3 rounded transition duration-200"
          >
            Edit
          </button>
          <button
            onClick={() => onDelete(todo._id)}
            className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-3 rounded transition duration-200"
          >
            Delete
          </button>
        </div>
      )}
    </div>
  );
};

export default TodoItem;