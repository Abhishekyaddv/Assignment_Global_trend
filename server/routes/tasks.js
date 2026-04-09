import express from 'express'

const router = express.Router()
let tasks = []
const MAX_TITLE_LENGTH = 120

const getValidTitle = (rawTitle) => {
  if (typeof rawTitle !== 'string') {
    return { error: 'Title Should be in string format' }
  }

  const title = rawTitle.trim()

  if (!title) {
    return { error: 'Title is required' }
  }

  if (title.length > MAX_TITLE_LENGTH) {
    return { error: `Title must be ${MAX_TITLE_LENGTH} characters or fewer` }
  }

  return { title }
}

router.get('/tasks', (req, res) => {
    res.status(200).send(tasks)
})

router.post('/tasks', (req, res) => {
  const { title, error } = getValidTitle(req.body?.title)

  if (error) {
    return res.status(400).json({ error })
  }

  const newTask = {
    id: crypto.randomUUID(), 
    title,
    completed: false,
    createdAt: new Date().toISOString()
  }

  tasks.push(newTask)
  res.status(201).json(newTask)
})

router.patch('/tasks/:id', (req, res) => {
  const task = tasks.find(t => t.id === req.params.id)
  
  if (!task) {
    return res.status(404).json({ error: 'Task not found' })
  }

  task.completed = !task.completed 
  res.status(200).json(task)
})

router.put('/tasks/:id', (req, res) => {
  const task = tasks.find(t => t.id === req.params.id)

  if (!task) {
    return res.status(404).json({ error: 'Task not found' })
  }

  const { title, error } = getValidTitle(req.body?.title)

  if (error) {
    return res.status(400).json({ error })
  }

  task.title = title
  res.status(200).json(task)
})

router.delete('/tasks/:id', (req, res) => {
  const taskExists = tasks.some(t => t.id === req.params.id)

  if (!taskExists) {
    return res.status(404).json({ error: 'Task not found' })
  }

  tasks = tasks.filter(t => t.id !== req.params.id)
  res.status(200).json({ message: 'Task deleted' })
})

export default router