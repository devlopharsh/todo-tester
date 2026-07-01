import { useEffect, useMemo, useState } from 'react';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import FilterBar from './components/FilterBar';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/tasks';

const App = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingTask, setEditingTask] = useState(null);
  const [filters, setFilters] = useState({ status: 'all', sortBy: 'createdAt', order: 'desc' });

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get(API_URL, {
        params: {
          status: filters.status === 'all' ? undefined : filters.status,
          sortBy: filters.sortBy,
          order: filters.order,
        },
      });
      setTasks(data.data || []);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to load tasks');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [filters.status, filters.sortBy, filters.order]);

  const handleSaveTask = async (taskData) => {
    try {
      if (editingTask) {
        const { data } = await axios.put(`${API_URL}/${editingTask._id}`, taskData);
        setTasks((prev) => prev.map((task) => (task._id === editingTask._id ? data.data : task)));
        toast.success('Task updated successfully');
      } else {
        const { data } = await axios.post(API_URL, taskData);
        setTasks((prev) => [data.data, ...prev]);
        toast.success('Task created successfully');
      }
      setEditingTask(null);
      await fetchTasks();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Something went wrong');
    }
  };

  const handleEditTask = (task) => setEditingTask(task);

  const handleDeleteTask = async (taskId) => {
    try {
      await axios.delete(`${API_URL}/${taskId}`);
      setTasks((prev) => prev.filter((task) => task._id !== taskId));
      toast.success('Task deleted successfully');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to delete task');
    }
  };

  const summary = useMemo(() => {
    const completed = tasks.filter((task) => task.status === 'Completed').length;
    const pending = tasks.filter((task) => task.status === 'Pending').length;
    const inProgress = tasks.filter((task) => task.status === 'In Progress').length;

    return { completed, pending, inProgress, total: tasks.length };
  }, [tasks]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-8 sm:px-6 lg:px-8">
        <header className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-2xl shadow-slate-950/40 backdrop-blur">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">Task Tracker</p>
              <h1 className="mt-2 text-3xl font-semibold sm:text-4xl">Plan your day with clarity</h1>
              <p className="mt-3 max-w-2xl text-sm text-slate-400 sm:text-base">
                Create, manage, and prioritize tasks with a smooth and modern workflow designed for focused execution.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { label: 'Total', value: summary.total },
                { label: 'Pending', value: summary.pending },
                { label: 'In Progress', value: summary.inProgress },
                { label: 'Completed', value: summary.completed },
              ].map((item) => (
                <div key={item.label} className="rounded-2xl border border-slate-800 bg-slate-950/70 px-3 py-3 text-center">
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-500">{item.label}</p>
                  <p className="mt-1 text-xl font-semibold text-white">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </header>

        <div className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
          <TaskForm onSave={handleSaveTask} editingTask={editingTask} onCancelEdit={() => setEditingTask(null)} />
          <div className="space-y-4">
            <FilterBar filters={filters} onChange={setFilters} />
            <TaskList tasks={tasks} loading={loading} onEdit={handleEditTask} onDelete={handleDeleteTask} />
          </div>
        </div>
      </div>
      <ToastContainer position="top-right" theme="dark" />
    </div>
  );
};

export default App;
