import { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../store';
import { setTasks, deleteTask, setLoading, setError } from '../store/slices/taskSlice';
import { taskAPI } from '../api/tasks';
import TaskForm from './TaskForm';

interface Task {
  id: string;
  title: string;
  description?: string;
  status: string;
}

const TaskList: React.FC = () => {
  const { tasks, loading, error } = useSelector((state: RootState) => state.tasks);
  const dispatch = useDispatch();
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    dispatch(setLoading(true));
    try {
      const fetchedTasks = await taskAPI.getTasks();
      dispatch(setTasks(fetchedTasks));
    } catch (err: any) {
      dispatch(setError(err.response?.data?.message || 'Failed to fetch tasks'));
    } finally {
      dispatch(setLoading(false));
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await taskAPI.deleteTask(id);
        dispatch(deleteTask(id));
      } catch (err: any) {
        dispatch(setError(err.response?.data?.message || 'Failed to delete task'));
      }
    }
  };

  const handleEdit = (task: Task) => {
    setEditingTask(task);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setEditingTask(null);
    setShowForm(false);
  };

  if (loading) return <div className="text-center py-4">Loading tasks...</div>;
  if (error) return <div className="text-center py-4 text-red-600">{error}</div>;

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Your Tasks</h2>
        <button
          onClick={() => setShowForm(true)}
          className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700"
        >
          Add Task
        </button>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {tasks.map((task) => (
          <div key={task.id} className="bg-white p-4 rounded-lg shadow-md">
            <h3 className="text-lg font-semibold mb-2">{task.title}</h3>
            {task.description && <p className="text-gray-600 mb-2">{task.description}</p>}
            <div className="flex justify-between items-center">
              <span className={`px-2 py-1 rounded text-sm ${
                task.status === 'completed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
              }`}>
                {task.status}
              </span>
              <div className="space-x-2">
                <button
                  onClick={() => handleEdit(task)}
                  className="text-indigo-600 hover:text-indigo-800"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(task.id)}
                  className="text-red-600 hover:text-red-800"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      {tasks.length === 0 && (
        <div className="text-center py-8 text-gray-500">No tasks yet. Create your first task!</div>
      )}
      {showForm && <TaskForm task={editingTask || undefined} onClose={handleCloseForm} />}
    </div>
  );
};

export default TaskList;
