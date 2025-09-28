import React, { useState } from 'react'
import { AppShell } from './components/AppShell'
import { ProjectDashboard } from './components/ProjectDashboard'
import { FileRepository } from './components/FileRepository'
import { TaskManager } from './components/TaskManager'
import { CommunicationHub } from './components/CommunicationHub'
import { mockData } from './data/mockData'

function App() {
  const [currentView, setCurrentView] = useState('dashboard')
  const [selectedProject, setSelectedProject] = useState(mockData.projects[0])
  const [projects, setProjects] = useState(mockData.projects)
  const [files, setFiles] = useState(mockData.files)
  const [tasks, setTasks] = useState(mockData.tasks)
  const [threads, setThreads] = useState(mockData.threads)
  const [messages, setMessages] = useState(mockData.messages)

  const addFile = (newFile) => {
    setFiles(prev => [...prev, newFile])
  }

  const addTask = (newTask) => {
    setTasks(prev => [...prev, newTask])
  }

  const addThread = (newThread) => {
    setThreads(prev => [...prev, newThread])
  }

  const addMessage = (threadId, newMessage) => {
    setMessages(prev => [...prev, { ...newMessage, threadId }])
  }

  const updateTask = (taskId, updates) => {
    setTasks(prev => prev.map(task => 
      task.taskId === taskId ? { ...task, ...updates } : task
    ))
  }

  const renderContent = () => {
    switch (currentView) {
      case 'files':
        return (
          <FileRepository 
            projectId={selectedProject.projectId}
            files={files.filter(f => f.projectId === selectedProject.projectId)}
            onAddFile={addFile}
          />
        )
      case 'tasks':
        return (
          <TaskManager 
            projectId={selectedProject.projectId}
            tasks={tasks.filter(t => t.projectId === selectedProject.projectId)}
            onAddTask={addTask}
            onUpdateTask={updateTask}
          />
        )
      case 'communication':
        return (
          <CommunicationHub 
            projectId={selectedProject.projectId}
            threads={threads.filter(t => t.projectId === selectedProject.projectId)}
            messages={messages}
            onAddThread={addThread}
            onAddMessage={addMessage}
          />
        )
      default:
        return (
          <ProjectDashboard 
            project={selectedProject}
            files={files.filter(f => f.projectId === selectedProject.projectId)}
            tasks={tasks.filter(t => t.projectId === selectedProject.projectId)}
            threads={threads.filter(t => t.projectId === selectedProject.projectId)}
          />
        )
    }
  }

  return (
    <div className="min-h-screen bg-bg">
      <AppShell
        currentView={currentView}
        onViewChange={setCurrentView}
        selectedProject={selectedProject}
        projects={projects}
        onProjectChange={setSelectedProject}
      >
        {renderContent()}
      </AppShell>
    </div>
  )
}

export default App