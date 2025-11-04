/* index.js */
const express = require('express');
const morgan = require('morgan');
const cors = require('cors');
const Person = require('./models/person');

const app = express();

/* Middlewares base */
app.use(cors());
app.use(express.json());
app.use(express.static('dist'));

/* morgan con cuerpo en POST */
morgan.token('body', (req) => (req.method === 'POST' ? JSON.stringify(req.body) : ''));
app.use(morgan(':method :url :status :res[content-length] - :response-time ms :body'));

/* Logger sencillo */
const requestLogger = (req, _res, next) => {
  console.log('Method:', req.method);
  console.log('Path:  ', req.path);
  console.log('Body:  ', req.body);
  console.log('---');
  next();
};
app.use(requestLogger);

/* Info (cuenta docs en DB) */
app.get('/info', async (_req, res, next) => {
  try {
    const count = await Person.estimatedDocumentCount();
    res.send(`Phonebook has info for ${count} people<br>${new Date().toString()}`);
  } catch (err) {
    next(err);
  }
});

/* CRUD API */
app.get('/api/persons', async (_req, res, next) => {
  try {
    const people = await Person.find({});
    res.json(people);
  } catch (err) {
    next(err);
  }
});

app.get('/api/persons/:id', async (req, res, next) => {
  try {
    const person = await Person.findById(req.params.id);
    if (!person) return res.status(404).end();
    res.json(person);
  } catch (err) {
    next(err);
  }
});

app.post('/api/persons', async (req, res, next) => {
  try {
    const { name, number } = req.body;
    const saved = await Person.create({ name, number });
    res.status(201).json(saved);
  } catch (err) {
    next(err);
  }
});

app.put('/api/persons/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, number } = req.body;

    const updated = await Person.findByIdAndUpdate(
      id,
      { name, number },
      { new: true, runValidators: true, context: 'query' }
    );

    if (!updated) return res.status(404).end();
    res.json(updated);
  } catch (err) {
    next(err);
  }
});

app.delete('/api/persons/:id', async (req, res, next) => {
  try {
    await Person.findByIdAndDelete(req.params.id);
    res.status(204).end();
  } catch (err) {
    next(err);
  }
});

/* Health + Version para CI/CD */
app.get('/health', (_req, res) => {
  res.send('ok');
});

app.get('/version', (_req, res) => {
  res.send('1'); // cambia este número para verificar despliegues
});

/* Manejador de errores (al final) */
const errorHandler = (error, _req, res, next) => {
  console.error(error.message);

  if (error.name === 'CastError') {
    return res.status(400).send({ error: 'malformatted id' });
  }
  if (error.name === 'ValidationError') {
    return res.status(400).json({ error: error.message });
  }

  next(error);
};
app.use(errorHandler);

/* Arranque */
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
