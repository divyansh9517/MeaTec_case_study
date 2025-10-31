import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import AuthForm from './components/AuthForm'
import TaskList from './components/TaskList'
import TaskForm from './components/TaskForm'
import { RootState } from './store'
import { logout } from './store/slices/authSlice'

function App() {
  const [showTaskForm, setShowTaskForm] = useState(false)
  const { user, token } = useSelector((state: RootState) => state.auth)
  const dispatch = useDispatch()

  const handleLogout = () => {
    dispatch(logout())
  }

  if (!token) {
    return <AuthForm />
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <h1 className="text-3xl font-bold text-gray-900">Task Management App</h1>
            <div className="flex items-center space-x-4">
              <span className="text-gray-700">Welcome, {user?.username}</span>
              <button
                onClick={() => setShowTaskForm(true)}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md"
              >
                Add Task
              </button>
              <button
                onClick={handleLogout}
                className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <TaskList />
        {showTaskForm && (
          <TaskForm onClose={() => setShowTaskForm(false)} />
        )}
      </main>
    </div>
  )
}

export default App
