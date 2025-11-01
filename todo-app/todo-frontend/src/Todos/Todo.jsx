import React from 'react'

export default function Todo({ todo, onToggle, onDelete }) {
  const handleToggle = () => {
    if (onToggle) onToggle(todo)
  }

  const handleDelete = () => {
    if (onDelete) onDelete(todo)
  }

  return (
    <li
      data-testid={`todo-${todo.id || todo._id}`}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        padding: '8px 0',
        borderBottom: '1px solid #eee'
      }}
    >
      <input
        type="checkbox"
        checked={Boolean(todo.done)}
        onChange={handleToggle}
        aria-label="toggle-todo"
      />
      <span
        style={{
          textDecoration: todo.done ? 'line-through' : 'none',
          opacity: todo.done ? 0.7 : 1
        }}
      >
        {todo.text}
      </span>
      <span style={{ marginLeft: 'auto', fontSize: 12, color: '#666' }}>
        {todo.done ? 'done' : 'pending'}
      </span>
      <button onClick={handleDelete} aria-label="delete-todo">
        delete
      </button>
    </li>
  )
}
