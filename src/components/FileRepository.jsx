import React, { useState } from 'react'
import { 
  Upload, 
  FileText, 
  Download, 
  History, 
  Search,
  Filter,
  MoreVertical,
  Eye
} from 'lucide-react'

export function FileRepository({ projectId, files, onAddFile }) {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedFile, setSelectedFile] = useState(null)
  const [showVersionHistory, setShowVersionHistory] = useState(false)
  const [uploadMode, setUploadMode] = useState(false)

  const filteredFiles = files.filter(file =>
    file.fileName.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleFileUpload = (event) => {
    const file = event.target.files[0]
    if (file) {
      const newFile = {
        fileId: Date.now(),
        projectId,
        fileName: file.name,
        fileUrl: URL.createObjectURL(file),
        currentVersionId: 1,
        uploadedByUserId: 1,
        uploadedAt: new Date().toISOString()
      }
      onAddFile(newFile)
      setUploadMode(false)
    }
  }

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const getFileIcon = (fileName) => {
    const extension = fileName.split('.').pop().toLowerCase()
    return <FileText className="h-5 w-5 text-blue-600" />
  }

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-textPrimary">File Repository</h1>
          <p className="text-textSecondary mt-1">Manage and version your project files</p>
        </div>
        <button
          onClick={() => setUploadMode(true)}
          className="btn-primary mt-4 sm:mt-0 inline-flex items-center"
        >
          <Upload className="mr-2 h-4 w-4" />
          Upload File
        </button>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-textSecondary" />
          <input
            type="text"
            placeholder="Search files..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 input"
          />
        </div>
        <button className="btn-outline inline-flex items-center">
          <Filter className="mr-2 h-4 w-4" />
          Filter
        </button>
      </div>

      {/* Upload Modal */}
      {uploadMode && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-surface rounded-lg p-6 w-full max-w-md mx-4">
            <h3 className="text-lg font-semibold text-textPrimary mb-4">Upload File</h3>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
              <Upload className="mx-auto h-12 w-12 text-gray-400 mb-4" />
              <p className="text-textSecondary mb-4">
                Choose a file to upload or drag and drop
              </p>
              <input
                type="file"
                onChange={handleFileUpload}
                className="hidden"
                id="file-upload"
              />
              <label
                htmlFor="file-upload"
                className="btn-primary cursor-pointer inline-block"
              >
                Choose File
              </label>
            </div>
            <div className="flex justify-end space-x-3 mt-6">
              <button
                onClick={() => setUploadMode(false)}
                className="btn-secondary"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Files Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredFiles.map(file => (
          <div key={file.fileId} className="card hover:shadow-lg transition-shadow cursor-pointer">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center space-x-3">
                {getFileIcon(file.fileName)}
                <div className="min-w-0 flex-1">
                  <p className="font-medium text-textPrimary truncate">
                    {file.fileName}
                  </p>
                  <p className="text-sm text-textSecondary">
                    Version {file.currentVersionId}
                  </p>
                </div>
              </div>
              <button className="p-1 hover:bg-gray-100 rounded">
                <MoreVertical className="h-4 w-4 text-textSecondary" />
              </button>
            </div>

            <div className="space-y-2 mb-4">
              <div className="flex justify-between text-sm">
                <span className="text-textSecondary">Size:</span>
                <span className="text-textPrimary">2.4 MB</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-textSecondary">Modified:</span>
                <span className="text-textPrimary">{formatDate(file.uploadedAt)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-textSecondary">Uploaded by:</span>
                <span className="text-textPrimary">John Engineer</span>
              </div>
            </div>

            <div className="flex space-x-2">
              <button className="flex-1 btn-outline text-sm inline-flex items-center justify-center">
                <Eye className="mr-1 h-3 w-3" />
                View
              </button>
              <button 
                onClick={() => {
                  setSelectedFile(file)
                  setShowVersionHistory(true)
                }}
                className="flex-1 btn-outline text-sm inline-flex items-center justify-center"
              >
                <History className="mr-1 h-3 w-3" />
                History
              </button>
              <button className="flex-1 btn-outline text-sm inline-flex items-center justify-center">
                <Download className="mr-1 h-3 w-3" />
                Download
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Version History Modal */}
      {showVersionHistory && selectedFile && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-surface rounded-lg p-6 w-full max-w-2xl mx-4 max-h-[80vh] overflow-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-textPrimary">
                Version History: {selectedFile.fileName}
              </h3>
              <button
                onClick={() => setShowVersionHistory(false)}
                className="text-textSecondary hover:text-textPrimary"
              >
                ×
              </button>
            </div>
            
            <div className="space-y-4">
              {[3, 2, 1].map(version => (
                <div key={version} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-textPrimary">Version {version}</span>
                    {version === selectedFile.currentVersionId && (
                      <span className="px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded">
                        Current
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-textSecondary mb-2">
                    {version === 3 ? 'Final review and corrections' : 
                     version === 2 ? 'Updated load calculations' : 
                     'Initial structural analysis'}
                  </p>
                  <div className="flex items-center justify-between text-sm text-textSecondary">
                    <span>By John Engineer</span>
                    <span>{formatDate(selectedFile.uploadedAt)}</span>
                  </div>
                  <div className="flex space-x-2 mt-3">
                    <button className="btn-outline text-sm">Download</button>
                    <button className="btn-outline text-sm">View</button>
                    {version !== selectedFile.currentVersionId && (
                      <button className="btn-outline text-sm">Restore</button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}