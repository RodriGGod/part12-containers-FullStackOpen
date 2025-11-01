import React from 'react'
import Todo from './Todo'

export default function List({ todos, onToggle, onDelete }) {
  if (!todos || todos.length === 0) {
    return <p>No todos yet</p>
  }

  return (
    <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
      {todos.map(t => (
        <Todo
          key={t.id || t._id}
          todo={t}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </ul>
  )
}
