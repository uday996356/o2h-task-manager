import { useState, useEffect, useCallback, useMemo } from 'react';
import {
  getAllTasks,
  createTask as apiCreate,
  updateTask as apiUpdate,
  deleteTask as apiDelete,
} from '../services/taskService';

const useTasks = () => {
  const [tasks, setTasks]     = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState('');

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const { data } = await getAllTasks();
      setTasks(data.data);
    } catch {
      setError('Failed to load tasks. Make sure the backend is running.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchTasks(); }, [fetchTasks]);

  const addTask = useCallback(async (formData) => {
    const { data } = await apiCreate(formData);
    setTasks((prev) => [data.data, ...prev]);
    return data.data;
  }, []);

  const editTask = useCallback(async (id, formData) => {
    const { data } = await apiUpdate(id, formData);
    setTasks((prev) => prev.map((t) => (t._id === id ? data.data : t)));
    return data.data;
  }, []);

  const removeTask = useCallback(async (id) => {
    await apiDelete(id);
    setTasks((prev) => prev.filter((t) => t._id !== id));
  }, []);

  const counts = useMemo(() =>
    tasks.reduce(
      (acc, t) => {
        acc.All += 1;
        acc[t.status] = (acc[t.status] || 0) + 1;
        return acc;
      },
      { All: 0, Pending: 0, 'In Progress': 0, Completed: 0 }
    ),
  [tasks]);

  return { tasks, loading, error, counts, fetchTasks, addTask, editTask, removeTask };
};

export default useTasks;
