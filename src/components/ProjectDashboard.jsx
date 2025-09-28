import React from 'react'
import { 
  FolderOpen, 
  CheckSquare, 
  MessageSquare, 
  Calendar,
  TrendingUp,
  FileText,
  Users,
  Clock
} from 'lucide-react'

export function ProjectDashboard({ project, files, tasks, threads }) {
  const stats = [
    {
      label: 'Total Files',
      value: files.length,
      icon: FileText,
      color: 'text-blue-600'
    },
    {
      label: 'Active Tasks',
      value: tasks.filter(t => t.status !== 'completed').length,
      icon: CheckSquare,
      color: 'text-green-600'
    },
    {
      label: 'Discussions',
      value: threads.length,
      icon: MessageSquare,
      color: 'text-purple-600'
    },
    {
      label: 'Team Members',
      value: 4,
      icon: Users,
      color: 'text-orange-600'
    }
  ]

  const recentFiles = files.slice(0, 3)
  const upcomingTasks = tasks
    .filter(t => t.status !== 'completed')
    .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))
    .slice(0, 3)

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric'
    })
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'text-green-600 bg-green-100'
      case 'in_progress':
        return 'text-blue-600 bg-blue-100'
      default:
        return 'text-gray-600 bg-gray-100'
    }
  }

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Project Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-textPrimary mb-2">
          {project.projectName}
        </h1>
        <p className="text-textSecondary mb-4">{project.description}</p>
        <div className="flex items-center text-sm text-textSecondary">
          <Calendar className="mr-2 h-4 w-4" />
          Last updated: {formatDate(project.updatedAt)}
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <div key={index} className="card">
              <div className="flex items-center">
                <div className={`p-2 rounded-md ${stat.color} bg-opacity-10`}>
                  <Icon className={`h-6 w-6 ${stat.color}`} />
                </div>
                <div className="ml-4">
                  <p className="text-2xl font-semibold text-textPrimary">
                    {stat.value}
                  </p>
                  <p className="text-sm text-textSecondary">{stat.label}</p>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Files */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-textPrimary">Recent Files</h3>
            <FolderOpen className="h-5 w-5 text-textSecondary" />
          </div>
          <div className="space-y-3">
            {recentFiles.map(file => (
              <div key={file.fileId} className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
                <div>
                  <p className="font-medium text-textPrimary">{file.fileName}</p>
                  <p className="text-sm text-textSecondary">
                    Updated {formatDate(file.uploadedAt)}
                  </p>
                </div>
                <div className="text-sm text-textSecondary">
                  v{file.currentVersionId}
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-4 text-primary hover:text-primary/80 text-sm font-medium">
            View All Files →
          </button>
        </div>

        {/* Upcoming Tasks */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-textPrimary">Upcoming Tasks</h3>
            <Clock className="h-5 w-5 text-textSecondary" />
          </div>
          <div className="space-y-3">
            {upcomingTasks.map(task => (
              <div key={task.taskId} className="p-3 bg-gray-50 rounded-md">
                <div className="flex items-start justify-between mb-2">
                  <p className="font-medium text-textPrimary">{task.title}</p>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(task.status)}`}>
                    {task.status.replace('_', ' ')}
                  </span>
                </div>
                <p className="text-sm text-textSecondary mb-2">
                  {task.description}
                </p>
                <div className="flex items-center text-sm text-textSecondary">
                  <Calendar className="mr-1 h-3 w-3" />
                  Due {formatDate(task.dueDate)}
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-4 text-primary hover:text-primary/80 text-sm font-medium">
            View All Tasks →
          </button>
        </div>
      </div>

      {/* Activity Feed */}
      <div className="card mt-8">
        <h3 className="text-lg font-semibold text-textPrimary mb-4">Recent Activity</h3>
        <div className="space-y-4">
          <div className="flex items-start space-x-3">
            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
              <FileText className="h-4 w-4 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-textPrimary">
                <span className="font-medium">John Engineer</span> uploaded a new version of structural_analysis.pdf
              </p>
              <p className="text-xs text-textSecondary">2 hours ago</p>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
              <CheckSquare className="h-4 w-4 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-textPrimary">
                <span className="font-medium">Sarah PM</span> created a new task: Review environmental impact assessment
              </p>
              <p className="text-xs text-textSecondary">1 day ago</p>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
              <MessageSquare className="h-4 w-4 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-textPrimary">
                <span className="font-medium">John Engineer</span> started a discussion on structural calculations
              </p>
              <p className="text-xs text-textSecondary">2 days ago</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}