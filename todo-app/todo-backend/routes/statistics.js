const express = require('express');
const { getAsync } = require('../redis')

const router = express.Router();

router.get('/', async (_req, res, next) => {
  try {
    const current = parseInt(await getAsync('added_todos')) || 0;
    res.json({ added_todos: current });
  } catch (err) {
    next(err);
  }
});

module.exports = router
