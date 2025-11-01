import { describe, test, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import '@testing-library/jest-dom'
import Todo from './Todo'

const base = (over = {}) => ({
  id: '1',
  text: 'Write tests',
  done: false,
  ...over
})

describe('<Todo />', () => {
  test('muestra el texto y el estado', () => {
    render(<Todo todo={base()} />)
    expect(screen.getByText('Write tests')).toBeInTheDocument()
    expect(screen.getByText('pending')).toBeInTheDocument()
  })

  test('marca done muestra estado done', () => {
    render(<Todo todo={base({ done: true })} />)
    expect(screen.getByText('Write tests')).toBeInTheDocument()
    expect(screen.getByText('done')).toBeInTheDocument()
  })

  test('dispara onToggle al cambiar el checkbox', () => {
    const onToggle = vi.fn()
    render(<Todo todo={base()} onToggle={onToggle} />)
    const cb = screen.getByLabelText('toggle-todo')
    fireEvent.click(cb)
    expect(onToggle).toHaveBeenCalledTimes(1)
    expect(onToggle).toHaveBeenCalledWith(expect.objectContaining({ id: '1' }))
  })

  test('dispara onDelete al pulsar delete', () => {
    const onDelete = vi.fn()
    render(<Todo todo={base()} onDelete={onDelete} />)
    fireEvent.click(screen.getByLabelText('delete-todo'))
    expect(onDelete).toHaveBeenCalledTimes(1)
    expect(onDelete).toHaveBeenCalledWith(expect.objectContaining({ id: '1' }))
  })
})
