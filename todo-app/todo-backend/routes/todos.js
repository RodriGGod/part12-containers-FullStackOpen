const express = require('express');
const { Todo } = require('../mongo');
const { getAsync, setAsync } = require('../redis'); // ⬅️ añade esto
const router = express.Router();

/* GET todos listing. */
router.get('/', async (_, res) => {
  const todos = await Todo.find({});
  res.send(todos);
});

/* POST todo to listing. */
router.post('/', async (req, res, next) => {
  try {
    const todo = await Todo.create({
      text: req.body.text,
      done: false
    });

    // ⬇️ contador en Redis
    const current = parseInt(await getAsync('added_todos')) || 0;
    await setAsync('added_todos', String(current + 1));

    res.status(201).send(todo);
  } catch (err) {
    next(err);
  }
});

const singleRouter = express.Router();

const findByIdMiddleware = async (req, res, next) => {
  const { id } = req.params;
  req.todo = await Todo.findById(id);
  if (!req.todo) return res.sendStatus(404);
  next();
};

/* DELETE todo. */
singleRouter.delete('/', async (req, res) => {
  await req.todo.delete();
  res.sendStatus(200);
});

/* GET todo. */
singleRouter.get('/', async (req, res) => {
  res.json(req.todo); // ya lo tenías para 12.7
});

/* PUT todo. */
singleRouter.put('/', async (req, res) => {
  const { text, done } = req.body;
  if (typeof text !== 'string' || typeof done !== 'boolean') {
    return res.status(400).json({ error: 'invalid payload' });
  }
  req.todo.text = text;
  req.todo.done = done;
  await req.todo.save();
  res.json(req.todo);
});

router.use('/:id', findByIdMiddleware, singleRouter);

module.exports = router;
