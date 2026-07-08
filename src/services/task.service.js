const AppError = require('../utils/AppError');

// In-memory store — replace with a database in production
const tasks = new Map();

const createTask = (userId, data) => {
  const task = {
    id: crypto.randomUUID(),
    userId,
    title: data.title,
    description: data.description || '',
    priority: data.priority || 'medium',
    completed: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  tasks.set(task.id, task);
  return task;
};

const getTasksByUser = (userId) => {
  return [...tasks.values()]
    .filter((t) => t.userId === userId)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
};

const getTaskById = (userId, taskId) => {
  const task = tasks.get(taskId);

  if (!task) {
    throw new AppError('Task not found.', 404);
  }

  if (task.userId !== userId) {
    throw new AppError('You do not have permission to access this task.', 403);
  }

  return task;
};

const updateTask = (userId, taskId, updates) => {
  const task = getTaskById(userId, taskId);

  const updated = {
    ...task,
    ...updates,
    updatedAt: new Date().toISOString(),
  };

  tasks.set(taskId, updated);
  return updated;
};

const deleteTask = (userId, taskId) => {
  getTaskById(userId, taskId);
  tasks.delete(taskId);
};

module.exports = { createTask, getTasksByUser, getTaskById, updateTask, deleteTask };
