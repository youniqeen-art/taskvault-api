const taskService = require('../services/task.service');

const createTask = (req, res, next) => {
  try {
    const task = taskService.createTask(req.user.id, req.body);
    res.status(201).json({ success: true, data: task });
  } catch (err) {
    next(err);
  }
};

const getTasks = (req, res, next) => {
  try {
    const tasks = taskService.getTasksByUser(req.user.id);
    res.json({ success: true, data: tasks, count: tasks.length });
  } catch (err) {
    next(err);
  }
};

const getTask = (req, res, next) => {
  try {
    const task = taskService.getTaskById(req.user.id, req.params.id);
    res.json({ success: true, data: task });
  } catch (err) {
    next(err);
  }
};

const updateTask = (req, res, next) => {
  try {
    const task = taskService.updateTask(req.user.id, req.params.id, req.body);
    res.json({ success: true, data: task });
  } catch (err) {
    next(err);
  }
};

const deleteTask = (req, res, next) => {
  try {
    taskService.deleteTask(req.user.id, req.params.id);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
};

module.exports = { createTask, getTasks, getTask, updateTask, deleteTask };
