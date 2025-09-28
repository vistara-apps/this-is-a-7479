import React from 'react'
import { 
  FolderOpen, 
  CheckSquare, 
  MessageSquare, 
  BarChart3, 
  Settings,
  Search,
  Bell,
  User
} from 'lucide-react'

export function AppShell({ children, currentView, onViewChange, selectedProject, projects, onProjectChange }) {
  const navigation = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'files', label: 'Files', icon: FolderOpen },
    { id: 'tasks', label: 'Tasks', icon: CheckSquare },
    { id: 'communication', label: 'Discussions', icon: MessageSquare },
  ]

  return (
    <div className="flex h-screen bg-bg">
      {/* Sidebar */}
      <div className="w-64 bg-surface border-r border-gray-200 flex flex-col">
        {/* Logo */}
        <div className="px-6 py-4 border-b border-gray-200">
          <h1 className="text-xl font-semibold text-textPrimary">EngiCollab</h1>
          <p className="text-sm text-textSecondary">Engineering Hub</p>
        </div>

        {/* Project Selector */}
        <div className="px-6 py-4 border-b border-gray-200">
          <label className="block text-sm font-medium text-textPrimary mb-2">
            Current Project
          </label>
          <select 
            value={selectedProject.projectId}
            onChange={(e) => {
              const project = projects.find(p => p.projectId === parseInt(e.target.value))
              onProjectChange(project)
            }}
            className="w-full input text-sm"
          >
            {projects.map(project => (
              <option key={project.projectId} value={project.projectId}>
                {project.projectName}
              </option>
            ))}
          </select>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-6 py-4">
          <ul className="space-y-2">
            {navigation.map(item => {
              const Icon = item.icon
              return (
                <li key={item.id}>
                  <button
                    onClick={() => onViewChange(item.id)}
                    className={`w-full flex items-center px-3 py-2 rounded-md text-sm transition-colors ${
                      currentView === item.id
                        ? 'bg-primary text-white'
                        : 'text-textSecondary hover:bg-gray-100 hover:text-textPrimary'
                    }`}
                  >
                    <Icon className="mr-3 h-4 w-4" />
                    {item.label}
                  </button>
                </li>
              )
            })}
          </ul>
        </nav>

        {/* Settings */}
        <div className="px-6 py-4 border-t border-gray-200">
          <button className="w-full flex items-center px-3 py-2 rounded-md text-sm text-textSecondary hover:bg-gray-100 hover:text-textPrimary transition-colors">
            <Settings className="mr-3 h-4 w-4" />
            Settings
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="bg-surface border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <h2 className="text-lg font-semibold text-textPrimary">
                {selectedProject.projectName}
              </h2>
            </div>
            <div className="flex items-center space-x-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-textSecondary" />
                <input
                  type="text"
                  placeholder="Search..."
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary/20 focus:border-primary"
                />
              </div>
              <button className="p-2 text-textSecondary hover:text-textPrimary">
                <Bell className="h-5 w-5" />
              </button>
              <button className="p-2 text-textSecondary hover:text-textPrimary">
                <User className="h-5 w-5" />
              </button>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  )
}