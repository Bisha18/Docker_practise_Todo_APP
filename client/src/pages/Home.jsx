import { useState, useEffect, useCallback } from 'react';
import toast from 'react-hot-toast';
import {
  getAllTodos,
  createTodo,
  updateTodo,
  deleteTodo,
} from '../api';
import TodoItem from '../components/TodoItem';
import Loader from '../components/Loader';

const Home = () => {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const fetchTodos = useCallback(async () => {
    try {
      setLoading(true);
      const res = await getAllTodos();
      setTodos(res.data.todos);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to fetch todos');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTodos();
  }, [fetchTodos]);

  const handleCreateTodo = async (e) => {
    e.preventDefault();
    if (!title || !description) {
      return toast.error('Title and description are required!');
    }
    try {
      const res = await createTodo({ title, description });
      toast.success(res.data.message);
      setTitle('');
      setDescription('');
      fetchTodos(); // Re-fetch todos to show the new one
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create todo');
    }
  };

  const handleUpdateTodo = async (id, updatedData) => {
    try {
      const res = await updateTodo(id, updatedData);
      toast.success(res.data.message);
      fetchTodos(); // Re-fetch to show updated data
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update todo');
    }
  };

  const handleDeleteTodo = async (id) => {
    try {
      const res = await deleteTodo(id);
      toast.success(res.data.message);
      fetchTodos(); // Re-fetch to remove the deleted todo
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to delete todo');
    }
  };

  return (
    <div>
      {/* Create Todo Form */}
      <div className="bg-gray-800 p-6 rounded-lg shadow-lg mb-8">
        <h2 className="text-2xl font-bold text-cyan-400 mb-4">Create a New Todo</h2>
        <form onSubmit={handleCreateTodo} className="space-y-4">
          <div>
            <input
              type="text"
              placeholder="Todo Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-gray-700 border border-gray-600 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-cyan-500"
            />
          </div>
          <div>
            <textarea
              placeholder="Todo Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-gray-700 border border-gray-600 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-cyan-500"
              rows="3"
            ></textarea>
          </div>
          <button
            type="submit"
            className="w-full py-2 px-4 bg-cyan-600 hover:bg-cyan-700 text-white font-bold rounded-md transition duration-200"
          >
            Add Todo
          </button>
        </form>
      </div>

      {/* Todo List */}
      <div>
        <h2 className="text-2xl font-bold mb-4">Your Todos</h2>
        {loading ? (
          <Loader />
        ) : (
          <div className="space-y-4">
            {todos.length > 0 ? (
              todos.map((todo) => (
                <TodoItem
                  key={todo._id}
                  todo={todo}
                  onUpdate={handleUpdateTodo}
                  onDelete={handleDeleteTodo}
                />
              ))
            ) : (
              <p className="text-center text-gray-500">No todos yet. Add one above!</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;