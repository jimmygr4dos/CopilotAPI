const express = require('express');
const tasksRouter = require('./routes/tasks.routes');

const app = express();

app.use(express.json());

// Rutas
app.use('/api/tasks', tasksRouter);

// 404
app.use((req, res, next) => {
  const err = new Error('Not Found');
  err.status = 404;
  next(err);
});

// Manejador de errores genérico
app.use((err, req, res, next) => {
  res.status(err.status || 500).json({
    error: {
      message: err.message,
    },
  });
});

// Levanta el servidor si se ejecuta directamente
if (require.main === module) {
  const port = process.env.PORT || 3000;
  app.listen(port, () => {
    console.log(`Server listening on port ${port}`);
  });
}

module.exports = app;
