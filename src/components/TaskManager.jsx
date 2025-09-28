import React, { useState } from 'react'
import { 
  Plus, 
  CheckSquare, 
  Clock, 
  Calendar,
  User,
  Filter,
  Search,
  MoreVertical
} from 'lucide-react'

export function TaskManager({ projectId, tasks, onAddTask, onUpdateTask }) {
  const [showCreateTask, setShowCreateTask] = useState(false)
  const [filterStatus, setFilterStatus] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [newTask, setNewTask] = useState({
    title: '',
    description: '',
    dueDate: '',
    assignedToUserId: 1
  })

  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         task.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = filterStatus === 'all' || task.status === filterStatus
    return matchesSearch && matchesFilter
  })

  const handleCreateTask = (e) => {
    e.preventDefault()
    const task = {
      taskId: Date.now(),
      projectId,
      ...newTask,
      status: 'pending',
      createdByUserId: 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
    onAddTask(task)
    setNewTask({
      title: '',
      description: '',
      dueDate: '',
      assignedToUserId: 1
    })
    setShowCreateTask(false)
  }

  const updateTaskStatus = (taskId, newStatus) => {
    onUpdateTask(taskId, { 
      status: newStatus, 
      updatedAt: new Date().toISOString() 
    })
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    })
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'text-green-600 bg-green-100 border-green-200'
      case 'in_progress':
        return 'text-blue-600 bg-blue-100 border-blue-200'
      default:
        return 'text-gray-600 bg-gray-100 border-gray-200'
    }
  }

  const getPriorityFromDueDate = (dueDate) => {
    const now = new Date()
    const due = new Date(dueDate)
    const diffDays = Math.ceil((due - now) / (1000 * 60 * 60 * 24))
    
    if (diffDays < 0) return { label: 'Overdue', color: 'text-red-600' }
    if (diffDays <= 3) return { label: 'Urgent', color: 'text-orange-600' }
    if (diffDays <= 7) return { label: 'High', color: 'text-yellow-600' }
    return { label: 'Normal', color: 'text-green-600' }
  }

  const statusOptions = [
    { value: 'all', label: 'All Tasks' },
    { value: 'pending', label: 'Pending' },
    { value: 'in_progress', label: 'In Progress' },
    { value: 'completed', label: 'Completed' }
  ]

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-textPrimary">Task Manager</h1>
          <p className="text-textSecondary mt-1">Track and manage project tasks</p>
        </div>
        <button
          onClick={() => setShowCreateTask(true)}
          className="btn-primary mt-4 sm:mt-0 inline-flex items-center"
        >
          <Plus className="mr-2 h-4 w-4" />
          Create Task
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-textSecondary" />
          <input
            type="text"
            placeholder="Search tasks..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 input"
          />
        </div>
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="input min-w-[150px]"
        >
          {statusOptions.map(option => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      {/* Task Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="card text-center">
          <p className="text-2xl font-semibold text-textPrimary">
            {tasks.filter(t => t.status === 'pending').length}
          </p>
          <p className="text-textSecondary">Pending</p>
        </div>
        <div className="card text-center">
          <p className="text-2xl font-semibold text-textPrimary">
            {tasks.filter(t => t.status === 'in_progress').length}
          </p>
          <p className="text-textSecondary">In Progress</p>
        </div>
        <div className="card text-center">
          <p className="text-2xl font-semibold text-textPrimary">
            {tasks.filter(t => t.status === 'completed').length}
          </p>
          <p className="text-textSecondary">Completed</p>
        </div>
      </div>

      {/* Tasks List */}
      <div className="space-y-4">
        {filteredTasks.map(task => {
          const priority = getPriorityFromDueDate(task.dueDate)
          return (
            <div key={task.taskId} className="card hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-start space-x-3 flex-1">
                  <button
                    onClick={() => updateTaskStatus(
                      task.taskId, 
                      task.status === 'completed' ? 'pending' : 'completed'
                    )}
                    className={`mt-1 p-1 rounded border-2 transition-colors ${
                      task.status === 'completed'
                        ? 'bg-green-500 border-green-500 text-white'
                        : 'border-gray-300 hover:border-green-400'
                    }`}
                  >
                    <CheckSquare className="h-4 w-4" />
                  </button>
                  <div className="flex-1 min-w-0">
                    <h3 className={`font-medium ${
                      task.status === 'completed' 
                        ? 'line-through text-textSecondary' 
                        : 'text-textPrimary'
                    }`}>
                      {task.title}
                    </h3>
                    <p className="text-textSecondary text-sm mt-1">
                      {task.description}
                    </p>
                  </div>
                </div>
                <button className="p-1 hover:bg-gray-100 rounded">
                  <MoreVertical className="h-4 w-4 text-textSecondary" />
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-sm">
                <span className={`px-2 py-1 rounded-full border font-medium ${getStatusColor(task.status)}`}>
                  {task.status.replace('_', ' ').replace(/^\w/, c => c.toUpperCase())}
                </span>
                
                <div className="flex items-center text-textSecondary">
                  <Calendar className="mr-1 h-3 w-3" />
                  Due {formatDate(task.dueDate)}
                </div>
                
                <div className={`flex items-center ${priority.color}`}>
                  <Clock className="mr-1 h-3 w-3" />
                  {priority.label}
                </div>
                
                <div className="flex items-center text-textSecondary">
                  <User className="mr-1 h-3 w-3" />
                  {task.assignedToUserId === 1 ? 'John Engineer' : 'Sarah PM'}
                </div>
              </div>

              {task.status === 'in_progress' && (
                <div className="mt-3 pt-3 border-t border-gray-200">
                  <div className="flex space-x-2">
                    <button
                      onClick={() => updateTaskStatus(task.taskId, 'pending')}
                      className="btn-outline text-sm"
                    >
                      Mark Pending
                    </button>
                    <button
                      onClick={() => updateTaskStatus(task.taskId, 'completed')}
                      className="btn-primary text-sm"
                    >
                      Mark Complete
                    </button>
                  </div>
                </div>
              )}

              {task.status === 'pending' && (
                <div className="mt-3 pt-3 border-t border-gray-200">
                  <button
                    onClick={() => updateTaskStatus(task.taskId, 'in_progress')}
                    className="btn-primary text-sm"
                  >
                    Start Working
                  </button>
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Create Task Modal */}
      {showCreateTask && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-surface rounded-lg p-6 w-full max-w-md mx-4">
            <h3 className="text-lg font-semibold text-textPrimary mb-4">Create New Task</h3>
            <form onSubmit={handleCreateTask} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-textPrimary mb-1">
                  Title
                </label>
                <input
                  type="text"
                  value={newTask.title}
                  onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                  className="w-full input"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-textPrimary mb-1">
                  Description
                </label>
                <textarea
                  value={newTask.description}
                  onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
                  className="w-full input"
                  rows="3"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-textPrimary mb-1">
                  Due Date
                </label>
                <input
                  type="date"
                  value={newTask.dueDate}
                  onChange={(e) => setNewTask({ ...newTask, dueDate: e.target.value })}
                  className="w-full input"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-textPrimary mb-1">
                  Assign To
                </label>
                <select
                  value={newTask.assignedToUserId}
                  onChange={(e) => setNewTask({ ...newTask, assignedToUserId: parseInt(e.target.value) })}
                  className="w-full input"
                >
                  <option value={1}>John Engineer</option>
                  <option value={2}>Sarah PM</option>
                </select>
              </div>
              
              <div className="flex justify-end space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowCreateTask(false)}
                  className="btn-secondary"
                >
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  Create Task
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}