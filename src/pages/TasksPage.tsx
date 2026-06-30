import { useEffect, useState } from 'react'
import { api } from '../services/api'
import { useAuth } from '../contexts/AuthContext'
import type { Task, TaskPriority } from '../types'

type Filter = 'all' | 'OPEN' | 'COMPLETE'

export function TasksPage() {
  const { user, logout } = useAuth()
  const [tasks, setTasks] = useState<Task[]>([])
  const [filter, setFilter] = useState<Filter>('all')
  const [title, setTitle] = useState('')
  const [priority, setPriority] = useState<TaskPriority>('MEDIUM')
  const [error, setError] = useState('')

  const loadTasks = async () => {
    const status = filter === 'all' ? undefined : filter
    const res = await api.getTasks(status)
    setTasks(res.tasks)
  }

  useEffect(() => {
    loadTasks().catch(() => setError('Failed to load tasks'))
  }, [filter])

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim()) return
    await api.createTask({ title: title.trim(), priority })
    setTitle('')
    await loadTasks()
  }

  const toggleComplete = async (task: Task) => {
    const status = task.status === 'OPEN' ? 'COMPLETE' : 'OPEN'
    await api.updateTask(task.id, { status })
    await loadTasks()
  }

  const handleDelete = async (id: string) => {
    await api.deleteTask(id)
    await loadTasks()
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b bg-white px-4 py-4">
        <div className="mx-auto flex max-w-3xl items-center justify-between">
          <h1 className="text-xl font-bold text-indigo-600">FocusFlow</h1>
          <div className="flex items-center gap-4 text-sm">
            <span className="text-slate-600">{user?.email}</span>
            <button onClick={() => logout()} className="text-slate-500 hover:text-slate-800">
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-8">
        <form onSubmit={handleCreate} className="flex flex-wrap gap-2 rounded-lg bg-white p-4 shadow">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="New task..."
            className="min-w-[200px] flex-1 rounded border border-slate-300 px-3 py-2"
          />
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value as TaskPriority)}
            className="rounded border border-slate-300 px-2 py-2"
          >
            <option value="LOW">Low</option>
            <option value="MEDIUM">Medium</option>
            <option value="HIGH">High</option>
          </select>
          <button type="submit" className="rounded-lg bg-indigo-600 px-4 py-2 text-white">
            Add
          </button>
        </form>

        <div className="mt-6 flex gap-2">
          {(['all', 'OPEN', 'COMPLETE'] as Filter[]).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-full px-3 py-1 text-sm ${
                filter === f ? 'bg-indigo-600 text-white' : 'bg-white text-slate-600 border'
              }`}
            >
              {f === 'all' ? 'All' : f === 'OPEN' ? 'Active' : 'Completed'}
            </button>
          ))}
        </div>

        {error && <p className="mt-4 text-red-600">{error}</p>}

        <ul className="mt-6 space-y-2">
          {tasks.length === 0 && (
            <li className="rounded-lg bg-white p-6 text-center text-slate-500">No tasks yet.</li>
          )}
          {tasks.map((task) => (
            <li
              key={task.id}
              className="flex items-center gap-3 rounded-lg bg-white p-4 shadow-sm"
            >
              <input
                type="checkbox"
                checked={task.status === 'COMPLETE'}
                onChange={() => toggleComplete(task)}
              />
              <div className="flex-1">
                <p
                  className={
                    task.status === 'COMPLETE' ? 'text-slate-400 line-through' : 'text-slate-900'
                  }
                >
                  {task.title}
                </p>
                <p className="text-xs text-slate-500">{task.priority}</p>
              </div>
              <button
                onClick={() => handleDelete(task.id)}
                className="text-sm text-red-500 hover:underline"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </main>
    </div>
  )
}
