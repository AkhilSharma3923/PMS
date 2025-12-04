import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Plus,
  Users,
  Calendar,
  Filter,
  Search,
  Grid,
  List,
  BarChart3,
  Settings,
  Eye,
  UserPlus,
  Clock,
  CheckCircle,
  AlertCircle,
  Building,
  FolderKanban,
  Tag,
  CalendarDays,
  ChevronDown,
  X,
  Check,
  User,
  Shield,
  Star
} from 'lucide-react';

const WorkspaceDetails = () => {
  const { workspaceId } = useParams();
  const [projects, setProjects] = useState([
    {
      id: 1,
      name: "Test Project",
      description: "Testing the platform",
      progress: 0,
      tasks: {
        total: 0,
        todo: 0,
        inProgress: 0,
        done: 0
      },
      status: "not_started",
      createdBy: "You",
      createdAt: "2024-03-15",
      dueDate: null,
      startDate: "2024-03-15",
      tags: ["testing", "platform"],
      members: [
        { id: 1, name: "You", role: "Owner" }
      ]
    }
  ]);

  const [showCreateProjectModal, setShowCreateProjectModal] = useState(false);
  const [newProject, setNewProject] = useState({
    title: '',
    description: '',
    status: 'not_started',
    startDate: '',
    dueDate: '',
    tags: [],
    currentTag: '',
    members: [],
    selectedMember: ''
  });

  const statusOptions = [
    { value: 'not_started', label: 'Not Started', color: 'bg-gray-400' },
    { value: 'planning', label: 'Planning', color: 'bg-blue-400' },
    { value: 'in_progress', label: 'In Progress', color: 'bg-yellow-400' },
    { value: 'review', label: 'Under Review', color: 'bg-purple-400' },
    { value: 'completed', label: 'Completed', color: 'bg-green-400' },
    { value: 'on_hold', label: 'On Hold', color: 'bg-red-400' }
  ];

  const teamMembers = [
    { id: 1, name: "You", email: "you@company.com", role: "Owner" },
    { id: 2, name: "John Doe", email: "john@company.com", role: "Admin" },
    { id: 3, name: "Jane Smith", email: "jane@company.com", role: "Member" },
    { id: 4, name: "Mike Johnson", email: "mike@company.com", role: "Member" },
    { id: 5, name: "Sarah Wilson", email: "sarah@company.com", role: "Member" }
  ];

  const roleOptions = [
    { value: 'owner', label: 'Owner', icon: Star },
    { value: 'admin', label: 'Admin', icon: Shield },
    { value: 'member', label: 'Member', icon: User },
    { value: 'viewer', label: 'Viewer', icon: Eye }
  ];

  const handleCreateProject = (e) => {
    e.preventDefault();
    const project = {
      id: projects.length + 1,
      name: newProject.title,
      description: newProject.description,
      progress: 0,
      tasks: { total: 0, todo: 0, inProgress: 0, done: 0 },
      status: newProject.status,
      createdBy: "You",
      createdAt: new Date().toISOString().split('T')[0],
      dueDate: newProject.dueDate,
      startDate: newProject.startDate,
      tags: newProject.tags,
      members: newProject.members
    };
    
    setProjects([...projects, project]);
    setNewProject({ 
      title: '', 
      description: '', 
      status: 'not_started',
      startDate: '',
      dueDate: '',
      tags: [],
      currentTag: '',
      members: [],
      selectedMember: ''
    });
    setShowCreateProjectModal(false);
  };

  const handleAddTag = () => {
    if (newProject.currentTag.trim() && !newProject.tags.includes(newProject.currentTag.trim())) {
      setNewProject({
        ...newProject,
        tags: [...newProject.tags, newProject.currentTag.trim()],
        currentTag: ''
      });
    }
  };

  const handleRemoveTag = (tagToRemove) => {
    setNewProject({
      ...newProject,
      tags: newProject.tags.filter(tag => tag !== tagToRemove)
    });
  };

  const handleAddMember = () => {
    if (newProject.selectedMember) {
      const member = teamMembers.find(m => m.id.toString() === newProject.selectedMember);
      if (member && !newProject.members.some(m => m.id === member.id)) {
        setNewProject({
          ...newProject,
          members: [...newProject.members, { ...member, projectRole: 'member' }],
          selectedMember: ''
        });
      }
    }
  };

  const handleRemoveMember = (memberId) => {
    setNewProject({
      ...newProject,
      members: newProject.members.filter(member => member.id !== memberId)
    });
  };

  const updateMemberRole = (memberId, newRole) => {
    setNewProject({
      ...newProject,
      members: newProject.members.map(member => 
        member.id === memberId ? { ...member, projectRole: newRole } : member
      )
    });
  };

  const workspace = {
    id: workspaceId,
    name: "Test Workspace",
    description: "For testing purposes",
    members: [
      { id: 1, name: "You", role: "Owner", avatar: "A" },
      { id: 2, name: "John Doe", role: "Member", avatar: "JD" },
      { id: 3, name: "Jane Smith", role: "Member", avatar: "JS" }
    ],
    stats: {
      totalProjects: projects.length,
      activeTasks: 0,
      completedTasks: 0,
      teamMembers: 3
    }
  };

  return (
    <div className="space-y-6">
      {/* Workspace Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold">{workspace.name}</h1>
            <p className="text-blue-100 mt-2">{workspace.description}</p>
            <div className="flex items-center space-x-6 mt-4">
              <div className="flex items-center">
                <Users className="h-5 w-5 mr-2" />
                <span>{workspace.stats.teamMembers} members</span>
              </div>
              <div className="flex items-center">
                <BarChart3 className="h-5 w-5 mr-2" />
                <span>{workspace.stats.totalProjects} projects</span>
              </div>
            </div>
          </div>
          <div className="hidden md:flex items-center space-x-3">
            <button className="px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg">
              <Settings className="h-5 w-5" />
            </button>
            <button className="px-4 py-2 bg-white text-blue-600 rounded-lg font-medium hover:bg-gray-100">
              <UserPlus className="h-5 w-5 inline mr-2" />
              Invite Members
            </button>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: "Total Projects", value: workspace.stats.totalProjects, icon: <BarChart3 className="h-5 w-5" />, color: "bg-blue-500" },
          { label: "Active Tasks", value: workspace.stats.activeTasks, icon: <Clock className="h-5 w-5" />, color: "bg-yellow-500" },
          { label: "Completed", value: workspace.stats.completedTasks, icon: <CheckCircle className="h-5 w-5" />, color: "bg-green-500" },
          { label: "Team Members", value: workspace.stats.teamMembers, icon: <Users className="h-5 w-5" />, color: "bg-purple-500" }
        ].map((stat, index) => (
          <div key={index} className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div className={`p-3 rounded-lg ${stat.color} bg-opacity-10`}>
                {stat.icon}
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                <div className="text-sm text-gray-500">{stat.label}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Projects Section */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
        <div className="p-6 border-b border-gray-200">
          <div className="flex flex-col md:flex-row md:items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-gray-900">Projects</h2>
              <p className="text-gray-600 text-sm mt-1">Manage and track all projects in this workspace</p>
            </div>
            <div className="flex items-center space-x-3 mt-4 md:mt-0">
              <button className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50">
                <Filter className="h-4 w-4 inline mr-2" />
                Filter
              </button>
              <button 
                onClick={() => setShowCreateProjectModal(true)}
                className="px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg font-medium hover:from-blue-700 hover:to-indigo-700"
              >
                <Plus className="h-4 w-4 inline mr-2" />
                Create Project
              </button>
            </div>
          </div>
        </div>

        {/* Projects List */}
        <div className="p-6">
          {projects.length === 0 ? (
            <div className="text-center py-12">
              <div className="h-16 w-16 mx-auto mb-4 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
                <FolderKanban className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No projects yet</h3>
              <p className="text-gray-600 mb-6">Get started by creating your first project in this workspace</p>
              <button 
                onClick={() => setShowCreateProjectModal(true)}
                className="px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg font-medium hover:from-blue-700 hover:to-indigo-700"
              >
                <Plus className="h-5 w-5 inline mr-2" />
                Create Project
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project) => (
                <Link 
                  key={project.id}
                  to={`/layout/workspace/${workspaceId}/project/${project.id}`}
                  className="border border-gray-200 rounded-xl p-5 hover:border-blue-300 hover:shadow-md transition-all block"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="font-bold text-gray-900 text-lg">{project.name}</h3>
                      <p className="text-gray-600 text-sm mt-1">{project.description}</p>
                    </div>
                    <div className={`h-3 w-3 rounded-full ${
                      project.status === 'not_started' ? 'bg-gray-400' :
                      project.status === 'in_progress' ? 'bg-yellow-400' :
                      project.status === 'completed' ? 'bg-green-400' : 'bg-blue-400'
                    }`} />
                  </div>
                  
                  {/* Progress Bar */}
                  <div className="mb-4">
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-600">Progress</span>
                      <span className="font-medium">{project.progress}%</span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-blue-500 transition-all duration-500"
                        style={{ width: `${project.progress}%` }}
                      />
                    </div>
                  </div>
                  
                  {/* Task Stats */}
                  <div className="grid grid-cols-4 gap-2 mb-4">
                    <div className="text-center p-2 bg-gray-50 rounded">
                      <div className="font-bold text-gray-900">{project.tasks.total}</div>
                      <div className="text-xs text-gray-500">Total</div>
                    </div>
                    <div className="text-center p-2 bg-blue-50 rounded">
                      <div className="font-bold text-blue-700">{project.tasks.todo}</div>
                      <div className="text-xs text-blue-600">To Do</div>
                    </div>
                    <div className="text-center p-2 bg-yellow-50 rounded">
                      <div className="font-bold text-yellow-700">{project.tasks.inProgress}</div>
                      <div className="text-xs text-yellow-600">In Progress</div>
                    </div>
                    <div className="text-center p-2 bg-green-50 rounded">
                      <div className="font-bold text-green-700">{project.tasks.done}</div>
                      <div className="text-xs text-green-600">Done</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <span>Created by {project.createdBy}</span>
                    <span>{project.createdAt}</span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Team Members */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-gray-900">Team Members</h2>
              <p className="text-gray-600 text-sm mt-1">{workspace.members.length} people in this workspace</p>
            </div>
            <button className="px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg font-medium hover:from-blue-700 hover:to-indigo-700">
              <UserPlus className="h-4 w-4 inline mr-2" />
              Invite
            </button>
          </div>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {workspace.members.map((member) => (
              <div key={member.id} className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg">
                <div className="h-10 w-10 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold">
                  {member.avatar}
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-gray-900">{member.name}</h4>
                  <p className="text-sm text-gray-500">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Create Project Modal */}
      {showCreateProjectModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-900">Create New Project</h2>
                <button 
                  onClick={() => setShowCreateProjectModal(false)}
                  className="text-gray-500 hover:text-gray-700 p-1"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>
            
            <form onSubmit={handleCreateProject} className="p-6 space-y-6">
              {/* Project Title */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Project Title *
                </label>
                <input
                  type="text"
                  required
                  value={newProject.title}
                  onChange={(e) => setNewProject({...newProject, title: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="e.g., Website Redesign, Q2 Marketing Campaign"
                />
              </div>
              
              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  value={newProject.description}
                  onChange={(e) => setNewProject({...newProject, description: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  rows="3"
                  placeholder="Describe the project goals, objectives, and scope..."
                />
              </div>

              {/* Status */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Status
                </label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {statusOptions.map((status) => (
                    <label
                      key={status.value}
                      className={`flex items-center justify-center p-3 border rounded-lg cursor-pointer transition-all ${
                        newProject.status === status.value
                          ? 'border-blue-500 bg-blue-50 ring-2 ring-blue-100'
                          : 'border-gray-300 hover:border-gray-400'
                      }`}
                    >
                      <input
                        type="radio"
                        name="status"
                        value={status.value}
                        checked={newProject.status === status.value}
                        onChange={(e) => setNewProject({...newProject, status: e.target.value})}
                        className="sr-only"
                      />
                      <div className="flex items-center space-x-2">
                        <div className={`h-3 w-3 rounded-full ${status.color}`} />
                        <span className="text-sm font-medium">{status.label}</span>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {/* Dates */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Start Date
                  </label>
                  <div className="relative">
                    <CalendarDays className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input
                      type="date"
                      value={newProject.startDate}
                      onChange={(e) => setNewProject({...newProject, startDate: e.target.value})}
                      className="w-full pl-10 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Due Date
                  </label>
                  <div className="relative">
                    <CalendarDays className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input
                      type="date"
                      value={newProject.dueDate}
                      onChange={(e) => setNewProject({...newProject, dueDate: e.target.value})}
                      className="w-full pl-10 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                </div>
              </div>

              {/* Tags */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tags
                </label>
                <div className="flex space-x-2 mb-3">
                  <div className="relative flex-1">
                    <Tag className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input
                      type="text"
                      value={newProject.currentTag}
                      onChange={(e) => setNewProject({...newProject, currentTag: e.target.value})}
                      onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddTag())}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Type a tag and press Enter or click Add"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={handleAddTag}
                    className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                  >
                    Add
                  </button>
                </div>
                
                {newProject.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {newProject.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-blue-100 text-blue-700"
                      >
                        {tag}
                        <button
                          type="button"
                          onClick={() => handleRemoveTag(tag)}
                          className="ml-2 text-blue-500 hover:text-blue-700"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Members */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Team Members
                </label>
                
                {/* Add Member */}
                <div className="flex space-x-2 mb-3">
                  <select
                    value={newProject.selectedMember}
                    onChange={(e) => setNewProject({...newProject, selectedMember: e.target.value})}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="">Select a team member</option>
                    {teamMembers.map(member => (
                      <option key={member.id} value={member.id}>
                        {member.name} ({member.role})
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={handleAddMember}
                    className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                  >
                    Add Member
                  </button>
                </div>

                {/* Added Members List */}
                {newProject.members.length > 0 && (
                  <div className="space-y-3">
                    {newProject.members.map((member) => (
                      <div key={member.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <div className="h-8 w-8 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 flex items-center justify-center text-white text-sm font-bold">
                            {member.name.charAt(0)}
                          </div>
                          <div>
                            <div className="font-medium text-gray-900">{member.name}</div>
                            <div className="text-sm text-gray-500">{member.email}</div>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-3">
                          <select
                            value={member.projectRole || 'member'}
                            onChange={(e) => updateMemberRole(member.id, e.target.value)}
                            className="px-3 py-1 border border-gray-300 rounded-lg text-sm"
                          >
                            <option value="owner">Owner</option>
                            <option value="admin">Admin</option>
                            <option value="member">Member</option>
                            <option value="viewer">Viewer</option>
                          </select>
                          
                          <button
                            type="button"
                            onClick={() => handleRemoveMember(member.id)}
                            className="p-1 text-gray-400 hover:text-red-600"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              
              {/* Form Actions */}
              <div className="flex justify-end space-x-3 pt-6 border-t border-gray-200">
                <button
                  type="button"
                  onClick={() => setShowCreateProjectModal(false)}
                  className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg font-medium hover:from-blue-700 hover:to-indigo-700"
                >
                  Create Project
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default WorkspaceDetails;