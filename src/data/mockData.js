export const mockData = {
  users: [
    {
      userId: 1,
      username: 'john_engineer',
      email: 'john@example.com',
      profilePictureUrl: null
    },
    {
      userId: 2,
      username: 'sarah_pm',
      email: 'sarah@example.com',
      profilePictureUrl: null
    }
  ],
  projects: [
    {
      projectId: 1,
      projectName: 'Bridge Design Project',
      description: 'Structural design and analysis for downtown bridge renovation',
      createdAt: '2024-01-15T10:00:00Z',
      updatedAt: '2024-01-20T15:30:00Z'
    },
    {
      projectId: 2,
      projectName: 'Manufacturing Process Optimization',
      description: 'Improving efficiency in production line automation',
      createdAt: '2024-01-10T09:00:00Z',
      updatedAt: '2024-01-18T11:45:00Z'
    }
  ],
  files: [
    {
      fileId: 1,
      projectId: 1,
      fileName: 'structural_analysis.pdf',
      fileUrl: '/docs/structural_analysis_v3.pdf',
      currentVersionId: 3,
      uploadedByUserId: 1,
      uploadedAt: '2024-01-20T14:00:00Z'
    },
    {
      fileId: 2,
      projectId: 1,
      fileName: 'bridge_blueprint.dwg',
      fileUrl: '/docs/bridge_blueprint_v2.dwg',
      currentVersionId: 2,
      uploadedByUserId: 2,
      uploadedAt: '2024-01-19T11:30:00Z'
    },
    {
      fileId: 3,
      projectId: 2,
      fileName: 'process_flow.pdf',
      fileUrl: '/docs/process_flow_v1.pdf',
      currentVersionId: 1,
      uploadedByUserId: 1,
      uploadedAt: '2024-01-18T16:20:00Z'
    }
  ],
  fileVersions: [
    {
      versionId: 1,
      fileId: 1,
      versionNumber: 1,
      fileUrl: '/docs/structural_analysis_v1.pdf',
      changedByUserId: 1,
      changedAt: '2024-01-15T10:00:00Z',
      commitMessage: 'Initial structural analysis'
    },
    {
      versionId: 2,
      fileId: 1,
      versionNumber: 2,
      fileUrl: '/docs/structural_analysis_v2.pdf',
      changedByUserId: 1,
      changedAt: '2024-01-18T14:30:00Z',
      commitMessage: 'Updated load calculations'
    },
    {
      versionId: 3,
      fileId: 1,
      versionNumber: 3,
      fileUrl: '/docs/structural_analysis_v3.pdf',
      changedByUserId: 1,
      changedAt: '2024-01-20T14:00:00Z',
      commitMessage: 'Final review and corrections'
    }
  ],
  tasks: [
    {
      taskId: 1,
      projectId: 1,
      title: 'Complete structural calculations',
      description: 'Finalize load analysis and stress calculations for main bridge supports',
      status: 'in_progress',
      dueDate: '2024-01-25T17:00:00Z',
      assignedToUserId: 1,
      createdByUserId: 2,
      createdAt: '2024-01-15T09:00:00Z',
      updatedAt: '2024-01-20T10:15:00Z'
    },
    {
      taskId: 2,
      projectId: 1,
      title: 'Review environmental impact assessment',
      description: 'Analyze environmental factors and compliance requirements',
      status: 'pending',
      dueDate: '2024-01-30T17:00:00Z',
      assignedToUserId: 2,
      createdByUserId: 1,
      createdAt: '2024-01-16T14:00:00Z',
      updatedAt: '2024-01-16T14:00:00Z'
    },
    {
      taskId: 3,
      projectId: 2,
      title: 'Optimize conveyor belt speed',
      description: 'Determine optimal speed settings for improved throughput',
      status: 'completed',
      dueDate: '2024-01-20T17:00:00Z',
      assignedToUserId: 1,
      createdByUserId: 2,
      createdAt: '2024-01-10T11:00:00Z',
      updatedAt: '2024-01-18T15:30:00Z'
    }
  ],
  threads: [
    {
      threadId: 1,
      projectId: 1,
      itemId: 1,
      itemType: 'file',
      title: 'Discussion on structural analysis',
      createdAt: '2024-01-20T15:00:00Z'
    },
    {
      threadId: 2,
      projectId: 1,
      itemId: 1,
      itemType: 'task',
      title: 'Structural calculations progress',
      createdAt: '2024-01-18T10:00:00Z'
    }
  ],
  messages: [
    {
      messageId: 1,
      threadId: 1,
      userId: 2,
      content: 'The updated structural analysis looks good. Should we review the wind load calculations one more time?',
      createdAt: '2024-01-20T15:30:00Z',
      attachments: []
    },
    {
      messageId: 2,
      threadId: 1,
      userId: 1,
      content: 'Yes, I\'ll double-check those calculations. The wind tunnel data might need adjustment.',
      createdAt: '2024-01-20T16:00:00Z',
      attachments: []
    },
    {
      messageId: 3,
      threadId: 2,
      userId: 1,
      content: 'Making good progress on the calculations. About 70% complete.',
      createdAt: '2024-01-18T11:00:00Z',
      attachments: []
    }
  ]
}