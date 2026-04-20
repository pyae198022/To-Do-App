import React, { useEffect, useState } from 'react'
import './tailwild.css'

type Task = {
    id: string
    text: string
    done: boolean
}

export default function Todo() {
    const [tasks, setTasks] = useState<Task[]>(() => {
        try {
            const raw = localStorage.getItem('todo:tasks')
            return raw ? (JSON.parse(raw) as Task[]) : []
        } catch {
            return []
        }
    })
    const [text, setText] = useState('')

    useEffect(() => {
        localStorage.setItem('todo:tasks', JSON.stringify(tasks))
    }, [tasks])

    function addTask(e?: React.FormEvent) {
        e?.preventDefault()
        const trimmed = text.trim()
        if (!trimmed) return
        const newTask: Task = { id: String(Date.now()) + Math.random().toString(36).slice(2, 8), text: trimmed, done: false }
        setTasks((s) => [newTask, ...s])
        setText('')
    }

    function toggleDone(id: string) {
        setTasks((s) => s.map((t) => (t.id === id ? { ...t, done: !t.done } : t)))
    }

    function removeTask(id: string) {
        setTasks((s) => s.filter((t) => t.id !== id))
    }

    function clearAll() {
        setTasks([])
    }

    return (
        <div className="todo-container flex items-start justify-center py-16">
            <div className="w-full max-w-2xl bg-white/5 backdrop-blur-md rounded-xl p-6 shadow-lg">
                <header className="mb-4">
                    <h1 className="text-3xl md:text-4xl font-bold text-white text-center">My Todo List</h1>
                    <p className="text-sm text-gray-300 text-center">List of your daily tasks</p>
                </header>

                <form className="flex gap-2 mb-6" onSubmit={addTask}>
                    <input
                        className="flex-1 px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
                        placeholder="Add a task and press Enter"
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        aria-label="New task"
                    />
                    <button
                        type="submit"
                        className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-500 transition"
                    >
                        Add
                    </button>
                </form>

                <section>
                    {tasks.length === 0 ? (
                        <p className="text-center text-gray-300">No tasks yet — add one above.</p>
                    ) : (
                        <ul className="space-y-3">
                            {tasks.map((t) => (
                                <li key={t.id} className="flex items-center justify-between bg-white/10 p-3 rounded-lg">
                                    <div className="flex items-center gap-3">
                                        <input
                                            id={`chk-${t.id}`}
                                            type="checkbox"
                                            checked={t.done}
                                            onChange={() => toggleDone(t.id)}
                                            className="w-5 h-5"
                                        />
                                        <label htmlFor={`chk-${t.id}`} className={`select-none ${t.done ? 'line-through text-gray-400' : 'text-white'}`}>
                                            {t.text}
                                        </label>
                                    </div>

                                    <div className="flex items-center gap-2">
                                        <button
                                            onClick={() => removeTask(t.id)}
                                            className="text-sm px-3 py-1 bg-red-600 text-white rounded hover:bg-red-500"
                                            aria-label={`Delete ${t.text}`}
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    )}
                </section>

                <footer className="mt-6 flex items-center justify-between">
                    <div className="text-sm text-gray-300">{tasks.length} task{tasks.length !== 1 ? 's' : ''}</div>
                    <div>
                        <button onClick={clearAll} className="px-3 py-1 bg-gray-700 text-white rounded hover:bg-gray-600">
                            Clear All
                        </button>
                    </div>
                </footer>
            </div>
        </div>
    )
}