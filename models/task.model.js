let uuidv4;
try {
  // prefer the official uuid package if installed
  uuidv4 = require('uuid').v4;
} catch (e) {
  // fallback to a reasonably-unique id generator
  uuidv4 = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

const VALID_PRIORITIES = ['low', 'medium', 'high'];

class Task {
  constructor({
    id,
    title,
    description = '',
    completed = false,
    priority = 'low',
    createdAt,
    updatedAt,
  } = {}) {
    if (!title || typeof title !== 'string') {
      throw new TypeError('Task `title` is required and must be a string');
    }

    if (!VALID_PRIORITIES.includes(priority)) {
      throw new TypeError(`Task \`priority\` must be one of: ${VALID_PRIORITIES.join(', ')}`);
    }

    this.id = id || uuidv4();
    this.title = title;
    this.description = description;
    this.completed = Boolean(completed);
    this.priority = priority;
    const now = new Date().toISOString();
    this.createdAt = createdAt || now;
    this.updatedAt = updatedAt || now;
  }

  static create(data = {}) {
    return new Task(data);
  }

  update(fields = {}) {
    const allowed = ['title', 'description', 'completed', 'priority'];
    let changed = false;
    for (const key of allowed) {
      if (Object.prototype.hasOwnProperty.call(fields, key)) {
        if (key === 'priority' && !VALID_PRIORITIES.includes(fields.priority)) {
          throw new TypeError(`Task \`priority\` must be one of: ${VALID_PRIORITIES.join(', ')}`);
        }
        this[key] = key === 'completed' ? Boolean(fields[key]) : fields[key];
        changed = true;
      }
    }
    if (changed) this.updatedAt = new Date().toISOString();
    return this;
  }

  toggleCompleted() {
    this.completed = !this.completed;
    this.updatedAt = new Date().toISOString();
    return this.completed;
  }

  toJSON() {
    return {
      id: this.id,
      title: this.title,
      description: this.description,
      completed: this.completed,
      priority: this.priority,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
    };
  }

  static fromJSON(obj = {}) {
    return new Task(obj);
  }
}

// Convenience helpers
function createTask(data) {
  return Task.create(data);
}

module.exports = {
  Task,
  createTask,
  VALID_PRIORITIES,
};
