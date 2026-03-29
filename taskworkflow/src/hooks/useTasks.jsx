// hooks/useTasks.js
import { useEffect, useState } from 'react';
import { STATUSES, VIEWS } from '../data/contracts';

const STORAGE_KEY = 'task-workflow-portal:v1';

const initialTasks = [
  {
    id: '1',
    title: 'Design landing page',
    description: 'Create hero section and CTA for marketing site.',
    status: STATUSES.BACKLOG,
    deadline: new Date(Date.now() + 86400000).toISOString().split('T')[0], // Tomorrow
  },
  {
    id: '2',
    title: 'Implement auth',
    description: 'Setup login flow and JWT handling.',
    status: STATUSES.IN_PROGRESS,
    deadline: new Date(Date.now() + 86400000 * 3).toISOString().split('T')[0], // 3 Days later
  },
];

export function useTasks() {
  const [tasks, setTasks] = useState([]);
  const [activeView, setActiveView] = useState(VIEWS.LIST);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setTasks(JSON.parse(stored));
      } else {
        setTasks(initialTasks);
      }
    } catch (e) {
      setError('Failed to load tasks. Please refresh the page.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (e) {
      // silent fail is fine for demo
    }
  }, [tasks]);

  const createTask = (taskInput) => {
    const trimmedTitle = taskInput.title.trim();
    if (!trimmedTitle) {
      setError('Task title is required.');
      return;
    }
    setError('');

    const newTask = {
      id: crypto.randomUUID?.() || String(Date.now()),
      title: trimmedTitle,
      description: taskInput.description?.trim() || '',
      status: taskInput.status || STATUSES.BACKLOG,
      deadline: taskInput.deadline || '',
    };

    setTasks((prev) => [newTask, ...prev]);
    setActiveView(VIEWS.LIST);
  };

  const updateTaskStatus = (taskId, nextStatus) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId ? { ...task, status: nextStatus } : task
      )
    );
  };

  return {
    tasks,
    loading,
    error,
    activeView,
    searchQuery,
    createTask,
    updateTaskStatus,
    setActiveView,
    setSearchQuery,
  };
}
