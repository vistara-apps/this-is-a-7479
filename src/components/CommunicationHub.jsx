import React, { useState } from 'react'
import { 
  MessageSquare, 
  Plus, 
  Send, 
  Search,
  Filter,
  FileText,
  CheckSquare,
  Users,
  Clock
} from 'lucide-react'

export function CommunicationHub({ projectId, threads, messages, onAddThread, onAddMessage }) {
  const [selectedThread, setSelectedThread] = useState(null)
  const [showCreateThread, setShowCreateThread] = useState(false)
  const [newMessage, setNewMessage] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [newThread, setNewThread] = useState({
    title: '',
    itemId: '',
    itemType: 'general'
  })

  const filteredThreads = threads.filter(thread =>
    thread.title.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const threadMessages = selectedThread 
    ? messages.filter(msg => msg.threadId === selectedThread.threadId)
    : []

  const handleCreateThread = (e) => {
    e.preventDefault()
    const thread = {
      threadId: Date.now(),
      projectId,
      ...newThread,
      createdAt: new Date().toISOString()
    }
    onAddThread(thread)
    setNewThread({
      title: '',
      itemId: '',
      itemType: 'general'
    })
    setShowCreateThread(false)
  }

  const handleSendMessage = (e) => {
    e.preventDefault()
    if (!newMessage.trim() || !selectedThread) return

    const message = {
      messageId: Date.now(),
      userId: 1, // Current user
      content: newMessage,
      createdAt: new Date().toISOString(),
      attachments: []
    }
    
    onAddMessage(selectedThread.threadId, message)
    setNewMessage('')
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const getItemTypeIcon = (itemType) => {
    switch (itemType) {
      case 'file':
        return <FileText className="h-4 w-4 text-blue-600" />
      case 'task':
        return <CheckSquare className="h-4 w-4 text-green-600" />
      default:
        return <MessageSquare className="h-4 w-4 text-purple-600" />
    }
  }

  const getUserName = (userId) => {
    return userId === 1 ? 'John Engineer' : 'Sarah PM'
  }

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-8rem)]">
        {/* Threads List */}
        <div className="lg:col-span-1 flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-textPrimary">Discussions</h2>
            <button
              onClick={() => setShowCreateThread(true)}
              className="p-2 bg-primary text-white rounded-md hover:bg-primary/90"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>

          {/* Search */}
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-textSecondary" />
            <input
              type="text"
              placeholder="Search discussions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 input"
            />
          </div>

          {/* Threads */}
          <div className="flex-1 overflow-auto space-y-2">
            {filteredThreads.map(thread => {
              const threadMessageCount = messages.filter(m => m.threadId === thread.threadId).length
              const lastMessage = messages
                .filter(m => m.threadId === thread.threadId)
                .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))[0]

              return (
                <div
                  key={thread.threadId}
                  onClick={() => setSelectedThread(thread)}
                  className={`p-3 rounded-lg cursor-pointer transition-colors ${
                    selectedThread?.threadId === thread.threadId
                      ? 'bg-primary/10 border border-primary/20'
                      : 'bg-surface hover:bg-gray-50 border border-gray-200'
                  }`}
                >
                  <div className="flex items-start space-x-2 mb-2">
                    {getItemTypeIcon(thread.itemType)}
                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium text-textPrimary text-sm truncate">
                        {thread.title}
                      </h3>
                      <p className="text-xs text-textSecondary">
                        {thread.itemType === 'file' ? 'File Discussion' :
                         thread.itemType === 'task' ? 'Task Discussion' :
                         'General Discussion'}
                      </p>
                    </div>
                  </div>
                  
                  {lastMessage && (
                    <div className="text-xs text-textSecondary mb-2 truncate">
                      {lastMessage.content}
                    </div>
                  )}
                  
                  <div className="flex items-center justify-between text-xs text-textSecondary">
                    <span>{threadMessageCount} messages</span>
                    <span>{formatDate(thread.createdAt)}</span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Messages */}
        <div className="lg:col-span-2 flex flex-col">
          {selectedThread ? (
            <>
              {/* Thread Header */}
              <div className="bg-surface border border-gray-200 rounded-lg p-4 mb-4">
                <div className="flex items-center space-x-2 mb-2">
                  {getItemTypeIcon(selectedThread.itemType)}
                  <h2 className="text-lg font-semibold text-textPrimary">
                    {selectedThread.title}
                  </h2>
                </div>
                <p className="text-sm text-textSecondary">
                  Started {formatDate(selectedThread.createdAt)}
                </p>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-auto bg-surface border border-gray-200 rounded-lg p-4 mb-4">
                <div className="space-y-4">
                  {threadMessages.map(message => (
                    <div key={message.messageId} className="flex space-x-3">
                      <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                        <Users className="h-4 w-4 text-primary" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <span className="font-medium text-textPrimary text-sm">
                            {getUserName(message.userId)}
                          </span>
                          <span className="text-xs text-textSecondary">
                            {formatDate(message.createdAt)}
                          </span>
                        </div>
                        <p className="text-textPrimary text-sm">{message.content}</p>
                      </div>
                    </div>
                  ))}
                  
                  {threadMessages.length === 0 && (
                    <div className="text-center text-textSecondary py-8">
                      <MessageSquare className="mx-auto h-12 w-12 text-gray-300 mb-4" />
                      <p>No messages yet. Start the conversation!</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Message Input */}
              <form onSubmit={handleSendMessage} className="flex space-x-2">
                <input
                  type="text"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  placeholder="Type your message..."
                  className="flex-1 input"
                />
                <button
                  type="submit"
                  disabled={!newMessage.trim()}
                  className="btn-primary inline-flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center bg-surface border border-gray-200 rounded-lg">
              <div className="text-center text-textSecondary">
                <MessageSquare className="mx-auto h-16 w-16 text-gray-300 mb-4" />
                <h3 className="text-lg font-medium mb-2">Select a Discussion</h3>
                <p>Choose a discussion from the left to view messages</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Create Thread Modal */}
      {showCreateThread && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-surface rounded-lg p-6 w-full max-w-md mx-4">
            <h3 className="text-lg font-semibold text-textPrimary mb-4">Start New Discussion</h3>
            <form onSubmit={handleCreateThread} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-textPrimary mb-1">
                  Discussion Title
                </label>
                <input
                  type="text"
                  value={newThread.title}
                  onChange={(e) => setNewThread({ ...newThread, title: e.target.value })}
                  className="w-full input"
                  placeholder="What would you like to discuss?"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-textPrimary mb-1">
                  Discussion Type
                </label>
                <select
                  value={newThread.itemType}
                  onChange={(e) => setNewThread({ ...newThread, itemType: e.target.value })}
                  className="w-full input"
                >
                  <option value="general">General Discussion</option>
                  <option value="file">File Discussion</option>
                  <option value="task">Task Discussion</option>
                </select>
              </div>
              
              <div className="flex justify-end space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowCreateThread(false)}
                  className="btn-secondary"
                >
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  Start Discussion
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}