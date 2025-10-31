// routes/todos.js
const express = require('express');
const mongoose = require('mongoose');
const { Todo } = require('../mongo');

const router = express.Router();

/* GET /todos - listar todos */
router.get('/', async (_, res, next) => {
  try {
    const todos = await Todo.find({});
    res.json(todos);
  } catch (err) {
    next(err);
  }
});

/* POST /todos - crear un todo */
router.post('/', async (req, res, next) => {
  try {
    const todo = await Todo.create({
      text: req.body.text,
      done: false
    });
    res.status(201).json(todo);
  } catch (err) {
    next(err);
  }
});

/* Sub-router para /todos/:id */
const singleRouter = express.Router();

/* Middleware: cargar todo por id y validar ObjectId */
const findByIdMiddleware = async (req, res, next) => {
  try {
    const { id } = req.params;

    // 400 si el id no es un ObjectId válido
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ error: 'malformed id' });
    }

    const todo = await Todo.findById(id);
    if (!todo) return res.sendStatus(404);

    req.todo = todo;
    next();
  } catch (err) {
    next(err);
  }
};

/* DELETE /todos/:id - borrar un todo */
singleRouter.delete('/', async (req, res, next) => {
  try {
    await req.todo.deleteOne();
    res.sendStatus(200);
  } catch (err) {
    next(err);
  }
});

/* GET /todos/:id - obtener un todo */
singleRouter.get('/', (req, res) => {
  res.json(req.todo);
});

/* PUT /todos/:id - actualizar un todo */
singleRouter.put('/', async (req, res, next) => {
  try {
    const { text, done } = req.body;

    if (typeof text !== 'undefined') req.todo.text = text;
    if (typeof done !== 'undefined') req.todo.done = done;

    const updated = await req.todo.save(); // guarda con validaciones del schema
    res.json(updated);
  } catch (err) {
    next(err);
  }
});

/* Montar el subrouter con el middleware */
router.use('/:id', findByIdMiddleware, singleRouter);

module.exports = router;
