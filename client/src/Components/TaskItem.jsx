import { useState } from 'react'

const MAX_TITLE_LENGTH = 120

function TaskItem({ task, onToggle, onEdit, onDelete }) {
  const [isEditing, setIsEditing] = useState(false)
  const [title, setTitle] = useState(task.title)
  const [error, setError] = useState(null)

  const formattedCreatedAt = task.createdAt
    ? new Date(task.createdAt).toLocaleString()
    : null

  const handleSave = async () => {
    const trimmed = title.trim()

    if (!trimmed) {
      setError('Title cannot be empty')
      return
    }

    if (trimmed.length > MAX_TITLE_LENGTH) {
      setError(`Title must be ${MAX_TITLE_LENGTH} characters or fewer`)
      return
    }

    try {
      await onEdit(task.id, trimmed)
      setIsEditing(false)
      setError(null)
    } catch {
      setError('Could not save changes. Please try again.')
    }
  }

  const handleToggle = async () => {
    try {
      await onToggle(task.id)
      setError(null)
    } catch {
      setError('Could not update task status. Please try again.')
    }
  }

  const handleDelete = async () => {
    try {
      await onDelete(task.id)
      setError(null)
    } catch {
      setError('Could not delete task. Please try again.')
    }
  }

  const handleCancel = () => {
    setTitle(task.title)
    setIsEditing(false)
    setError(null)
  }

  return (
    <div className="rounded-lg border border-slate-200 bg-white px-3 py-2">
      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={handleToggle}
          className="h-4 w-4 accent-slate-700"
        />

        {isEditing ? (
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            maxLength={MAX_TITLE_LENGTH}
            className="flex-1 rounded-md border border-slate-300 px-2 py-1 text-sm outline-none focus:border-slate-500"
          />
        ) : (
          <span className={`flex-1 text-sm ${task.completed ? 'text-slate-400 line-through' : 'text-slate-800'}`}>
            {task.title}
          </span>
        )}

        {isEditing ? (
          <>
            <button
              onClick={handleSave}
              className="rounded-md bg-slate-800 px-2 py-1 text-xs font-medium text-white transition hover:bg-slate-700"
            >
              Save
            </button>
            <button
              onClick={handleCancel}
              className="rounded-md border border-slate-300 px-2 py-1 text-xs font-medium text-slate-700 transition hover:bg-slate-100"
            >
              Cancel
            </button>
          </>
        ) : (
          <button
            onClick={() => setIsEditing(true)}
            className="rounded-md border border-slate-300 px-2 py-1 text-xs font-medium text-slate-700 transition hover:bg-slate-100"
          >
            Edit
          </button>
        )}

        <button
          onClick={handleDelete}
          className="rounded-md border border-red-200 px-2 py-1 text-xs font-medium text-red-600 transition hover:bg-red-50"
        >
          Delete
        </button>
      </div>
      {formattedCreatedAt && (
        <p className="mt-2 text-xs text-slate-500">Created: {formattedCreatedAt}</p>
      )}
      {error && <p className="mt-2 text-xs text-red-600">{error}</p>}
    </div>
  )
}

export default TaskItem