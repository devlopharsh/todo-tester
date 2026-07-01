const Task = require('../models/taskModel');

const buildTaskQuery = (query = {}) => {
  const { status, sortBy = 'createdAt', order = 'desc' } = query;
  const filter = {};

  if (status && ['Pending', 'In Progress', 'Completed'].includes(status)) {
    filter.status = status;
  }

  const sort = {};
  sort[sortBy] = order === 'asc' ? 1 : -1;

  return { filter, sort };
};

exports.createTask = async (req, res, next) => {
  try {
    const { title, description, status, dueDate } = req.body;

    if (!title || typeof title !== 'string' || title.trim().length < 2) {
      return res.status(400).json({ message: 'Title is required and must be at least 2 characters long.' });
    }

    const task = await Task.create({
      title: title.trim(),
      description: description?.trim() || '',
      status,
      dueDate: dueDate ? new Date(dueDate) : null,
    });

    res.status(201).json({ success: true, data: task });
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: error.message });
    }
    next(error);
  }
};

exports.getTasks = async (req, res, next) => {
  try {
    const { filter, sort } = buildTaskQuery(req.query);
    const tasks = await Task.find(filter).sort(sort);

    res.status(200).json({ success: true, count: tasks.length, data: tasks });
  } catch (error) {
    next(error);
  }
};

exports.updateTask = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { title, description, status, dueDate } = req.body;

    if (title !== undefined && (!title || title.trim().length < 2)) {
      return res.status(400).json({ message: 'Title must be at least 2 characters long.' });
    }

    const updatedTask = await Task.findByIdAndUpdate(
      id,
      {
        ...(title !== undefined ? { title: title.trim() } : {}),
        ...(description !== undefined ? { description: description.trim() } : {}),
        ...(status !== undefined ? { status } : {}),
        ...(dueDate !== undefined ? { dueDate: dueDate ? new Date(dueDate) : null } : {}),
      },
      { new: true, runValidators: true }
    );

    if (!updatedTask) {
      return res.status(404).json({ message: 'Task not found.' });
    }

    res.status(200).json({ success: true, data: updatedTask });
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: error.message });
    }
    next(error);
  }
};

exports.deleteTask = async (req, res, next) => {
  try {
    const { id } = req.params;
    const task = await Task.findByIdAndDelete(id);

    if (!task) {
      return res.status(404).json({ message: 'Task not found.' });
    }

    res.status(200).json({ success: true, data: {} });
  } catch (error) {
    next(error);
  }
};
