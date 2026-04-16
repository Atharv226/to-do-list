import { useState, useEffect } from 'react'
import './index.css'

function App() {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('tasks')
    return savedTasks ? JSON.parse(savedTasks) : []
  })
  const [inputValue, setInputValue] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [editValue, setEditValue] = useState('')

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks))
  }, [tasks])

  const addTask = (e) => {
    e.preventDefault()
    if (!inputValue.trim()) return

    const newTask = {
      id: crypto.randomUUID(),
      text: inputValue,
      completed: false,
      createdAt: new Date().toISOString()
    }

    setTasks([newTask, ...tasks])
    setInputValue('')
  }

  const toggleTask = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ))
  }

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id))
  }

  const startEditing = (task) => {
    setEditingId(task.id)
    setEditValue(task.text)
  }

  const saveEdit = (id) => {
    if (!editValue.trim()) return
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, text: editValue } : task
    ))
    setEditingId(null)
  }

  const handleEditKeyDown = (e, id) => {
    if (e.key === 'Enter') saveEdit(id)
    if (e.key === 'Escape') setEditingId(null)
  }

  return (
    <div className="container">
      <h1>My Tasks</h1>
      
      <form className="input-group" onSubmit={addTask}>
        <input
          type="text"
          placeholder="Add a new task..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          autoFocus
        />
        <button type="submit" className="add-btn">Add</button>
      </form>

      <ul className="todo-list">
        {tasks.map(task => (
          <li key={task.id} className="todo-item">
            <div className="todo-content">
              <div 
                className={`checkbox ${task.completed ? 'checked' : ''}`}
                onClick={() => toggleTask(task.id)}
              ></div>
              
              {editingId === task.id ? (
                <input
                  className="edit-input"
                  value={editValue}
                  onChange={(e) => setEditValue(e.target.value)}
                  onBlur={() => saveEdit(task.id)}
                  onKeyDown={(e) => handleEditKeyDown(e, task.id)}
                  autoFocus
                />
              ) : (
                <span 
                  className={`todo-text ${task.completed ? 'completed' : ''}`}
                  onClick={() => toggleTask(task.id)}
                >
                  {task.text}
                </span>
              )}
            </div>
            
            <div className="item-actions">
              <button 
                className="edit-btn"
                onClick={() => startEditing(task)}
                aria-label="Edit task"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 20h9"></path>
                  <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path>
                </svg>
              </button>
              <button 
                className="delete-btn"
                onClick={() => deleteTask(task.id)}
                aria-label="Delete task"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 6h18"></path>
                  <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
                  <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
                </svg>
              </button>
            </div>
          </li>
        ))}
      </ul>

      {tasks.length === 0 && (
        <div style={{ textAlign: 'center', color: 'var(--text-muted)', marginTop: '2rem' }}>
          No tasks yet. Add one to get started!
        </div>
      )}
    </div>
  )
}

export default App
