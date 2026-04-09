import { useState, useEffect } from 'react'
import { getTasks, createTask, toggleTask, updateTask, deleteTask } from './api'
import TaskForm from './Components/TaskForm'
import TaskList from './Components/TaskList'

function App() {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [actionError, setActionError] = useState(null)
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    getTasks()
      .then(data => setTasks(data))
      .catch(() => setError('Failed to fetch tasks'))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <p className="p-6 text-center text-slate-600">Loading...</p>
  if (error) return <p className="p-6 text-center text-red-600">{error}</p>

  const handleCreate = async (title) => {
    try {
      setActionError(null)
      const newTask = await createTask(title)
      setTasks(prev => [...prev, newTask])
    } catch {
      setActionError('Failed to add task. Please try again.')
      throw new Error('Failed to add task')
    }
  }

  const handleToggle = async (id) => {
    try {
      setActionError(null)
      const updated = await toggleTask(id)
      setTasks(prev => prev.map(t => t.id === updated.id ? updated : t))
    } catch {
      setActionError('Failed to update task status. Please try again.')
      throw new Error('Failed to toggle task')
    }
  }

  const handleDelete = async (id) => {
    try {
      setActionError(null)
      await deleteTask(id)
      setTasks(prev => prev.filter(t => t.id !== id))
    } catch {
      setActionError('Failed to delete task. Please try again.')
      throw new Error('Failed to delete task')
    }
  }

  const handleEdit = async (id, title) => {
    try {
      setActionError(null)
      const updated = await updateTask(id, title)
      setTasks(prev => prev.map(t => t.id === updated.id ? updated : t))
    } catch {
      setActionError('Failed to update task title. Please try again.')
      throw new Error('Failed to edit task')
    }
  }

  const filteredTasks = tasks.filter(task => {
    if (filter === 'completed') return task.completed
    if (filter === 'pending') return !task.completed
    return true
  })

  const filterOptions = [
    { key: 'all', label: 'All' },
    { key: 'completed', label: 'Completed' },
    { key: 'pending', label: 'Pending' }
  ]

  return (
    <main className="mx-auto mt-10 w-full max-w-2xl px-4">
      <section className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
        <h1 className="mb-5 text-2xl font-semibold tracking-tight text-slate-800">Task Manager</h1>
        
        <TaskForm onAdd={handleCreate} />
        {actionError && <p className="mb-3 text-sm text-red-600">{actionError}</p>}
        <div className="mb-4 flex flex-wrap gap-2">
          {filterOptions.map(option => (
            <button
              key={option.key}
              type="button"
              onClick={() => setFilter(option.key)}
              className={`rounded-md px-3 py-1.5 text-sm transition ${
                filter === option.key
                  ? 'bg-slate-800 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
        <TaskList
          tasks={filteredTasks}
          onToggle={handleToggle}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </section>
    </main>
  )
}

export default App