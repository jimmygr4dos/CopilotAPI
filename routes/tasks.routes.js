const express = require('express');
const router = express.Router();
const { Task, createTask, VALID_PRIORITIES } = require('../models/task.model');

let tasks = [];

// Listar tareas
router.get('/', (req, res) => {
  res.json(tasks.map(t => (t && typeof t.toJSON === 'function') ? t.toJSON() : t));
});

// Obtener una tarea por id
router.get('/:id', (req, res) => {
  const task = tasks.find(t => t.id === req.params.id);
  if (!task) return res.status(404).json({ error: 'Task not found' });
  res.json(task.toJSON());
});

// Crear tarea
router.post('/', (req, res) => {
  const { title, description = '', priority } = req.body || {};
  if (!title || typeof title !== 'string' || title.trim() === '') {
    return res.status(400).json({ error: 'Title is required' });
  }
  if (priority && !VALID_PRIORITIES.includes(priority)) {
    return res.status(400).json({ error: `Priority must be one of: ${VALID_PRIORITIES.join(', ')}` });
  }

  try {
    // ensure completed defaults to false and timestamps are set by the model
    const task = createTask({ title: title.trim(), description, priority });
    tasks.push(task);
    return res.status(201).json(task.toJSON());
  } catch (err) {
    return res.status(400).json({ error: err.message || 'Invalid task data' });
  }
});

// Actualizar tarea
router.put('/:id', (req, res) => {
  const task = tasks.find(t => t.id === req.params.id);
  if (!task) return res.status(404).json({ error: 'Task not found' });

  const { title, description, completed, priority } = req.body || {};

  if (title !== undefined && (typeof title !== 'string' || title.trim() === '')) {
    return res.status(400).json({ error: 'Title must be a non-empty string' });
  }
  if (priority !== undefined && !VALID_PRIORITIES.includes(priority)) {
    return res.status(400).json({ error: `Priority must be one of: ${VALID_PRIORITIES.join(', ')}` });
  }

  try {
    task.update({
      ...(title !== undefined ? { title: title.trim() } : {}),
      ...(description !== undefined ? { description } : {}),
      ...(completed !== undefined ? { completed } : {}),
      ...(priority !== undefined ? { priority } : {}),
    });
    return res.json(task.toJSON());
  } catch (err) {
    return res.status(400).json({ error: err.message || 'Invalid update data' });
  }
});

// Eliminar tarea
router.delete('/:id', (req, res) => {
  const idx = tasks.findIndex(t => t.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Task not found' });
  tasks.splice(idx, 1);
  return res.status(204).end();
});

module.exports = router;
