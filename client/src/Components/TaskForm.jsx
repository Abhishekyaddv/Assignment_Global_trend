import { useState } from 'react'

const MAX_TITLE_LENGTH = 120

function TaskForm({ onAdd }) {
  const [title, setTitle] = useState('')
  const [error, setError] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!title.trim()) {
      setError('Title cannot be empty')
      return
    }

    if (title.trim().length > MAX_TITLE_LENGTH) {
      setError(`Title must be ${MAX_TITLE_LENGTH} characters or fewer`)
      return
    }

    try {
      await onAdd(title.trim())
      setTitle('')
      setError(null)
    } catch {
      setError('Could not add task. Please try again.')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-start">
      <div className="flex-1">
        <input
          type="text"
          placeholder="Enter task title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          maxLength={MAX_TITLE_LENGTH}
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none transition focus:border-slate-500"
        />
        {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
      </div>
      <button
        type="submit"
        className="rounded-lg bg-amber-950 px-4 py-2 text-sm font-medium text-white transition hover:bg-amber-950/90"
      >
        Add Task
      </button>
    </form>
  )
}

export default TaskForm