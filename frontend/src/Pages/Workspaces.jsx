import React, { useState } from 'react';
import { 
  Plus, 
  Users, 
  Calendar, 
  Building, 
  ChevronRight,
  FolderKanban,
  Search,
  Filter,
  Grid,
  List,
  Palette,
  Lock,
  Globe
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Workspaces = () => {
  const navigate = useNavigate();
  const [workspaces, setWorkspaces] = useState([
    {
      id: 1,
      name: "Test Workspace",
      description: "For testing purposes",
      members: 3,
      projects: 5,
      role: "Owner",
      createdAt: "2024-03-15",
      isActive: true,
      color: "#3B82F6"
    },
    {
      id: 2,
      name: "Development Team",
      description: "Software development projects",
      members: 12,
      projects: 8,
      role: "Admin",
      createdAt: "2024-02-20",
      isActive: true,
      color: "#8B5CF6"
    },
    {
      id: 3,
      name: "Marketing Campaigns",
      description: "All marketing initiatives",
      members: 6,
      projects: 3,
      role: "Member",
      createdAt: "2024-03-01",
      isActive: true,
      color: "#EC4899"
    }
  ]);

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newWorkspace, setNewWorkspace] = useState({
    name: '',
    description: '',
    visibility: 'private',
    color: '#3B82F6' // Default blue color
  });
  const [viewMode, setViewMode] = useState('grid');

  const handleCreateWorkspace = (e) => {
    e.preventDefault();
    const workspace = {
      id: workspaces.length + 1,
      name: newWorkspace.name,
      description: newWorkspace.description,
      members: 1,
      projects: 0,
      role: "Owner",
      createdAt: new Date().toISOString().split('T')[0],
      isActive: true,
      color: newWorkspace.color
    };
    
    setWorkspaces([...workspaces, workspace]);
    setNewWorkspace({ 
      name: '', 
      description: '', 
      visibility: 'private',
      color: '#3B82F6'
    });
    setShowCreateModal(false);
  };

  const handleEnterWorkspace = (workspaceId, workspaceName) => {
    console.log(`Entering workspace: ${workspaceName} (ID: ${workspaceId})`);
    
    navigate(`/layout/workspace/${workspaceId}`, {
      state: {
        workspaceId,
        workspaceName,
        workspace: workspaces.find(w => w.id === workspaceId)
      }
    });
  };

  const handleViewDetails = (workspaceId) => {
    navigate(`/layout/workspace/${workspaceId}`, {
      state: {
        workspaceId,
        workspace: workspaces.find(w => w.id === workspaceId)
      }
    });
  };

  const colorOptions = [
    { name: 'Blue', value: '#3B82F6' },
    { name: 'Indigo', value: '#4F46E5' },
    { name: 'Purple', value: '#8B5CF6' },
    { name: 'Pink', value: '#EC4899' },
    { name: 'Red', value: '#EF4444' },
    { name: 'Orange', value: '#F97316' },
    { name: 'Green', value: '#10B981' },
    { name: 'Teal', value: '#14B8A6' }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Workspaces</h1>
          <p className="text-gray-600 mt-2">Manage your teams and projects across different workspaces</p>
        </div>
        <div className="flex items-center space-x-3 mt-4 md:mt-0">
          <button 
            onClick={() => setShowCreateModal(true)}
            className="px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg font-medium hover:from-blue-700 hover:to-indigo-700 transition-all flex items-center"
          >
            <Plus className="h-4 w-4 mr-2" />
            Create Workspace
          </button>
        </div>
      </div>

      {/* Workspaces Grid/List */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
        <div className="p-6 border-b border-gray-200">
          <div className="flex flex-col md:flex-row md:items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <button 
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-lg ${viewMode === 'grid' ? 'bg-blue-100 text-blue-600' : 'text-gray-500 hover:bg-gray-100'}`}
                >
                  <Grid className="h-5 w-5" />
                </button>
                <button 
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-lg ${viewMode === 'list' ? 'bg-blue-100 text-blue-600' : 'text-gray-500 hover:bg-gray-100'}`}
                >
                  <List className="h-5 w-5" />
                </button>
              </div>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search workspaces..."
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>
            <button className="mt-4 md:mt-0 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 flex items-center">
              <Filter className="h-4 w-4 mr-2" />
              Filter
            </button>
          </div>
        </div>

        {/* Workspaces Content */}
        <div className="p-6">
          {workspaces.length === 0 ? (
            <div className="text-center py-12">
              <Building className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No workspaces found</h3>
              <p className="text-gray-600 mb-6">Create a new workspace to get started</p>
              <button 
                onClick={() => setShowCreateModal(true)}
                className="px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg font-medium hover:from-blue-700 hover:to-indigo-700"
              >
                <Plus className="h-5 w-5 inline mr-2" />
                Create Your First Workspace
              </button>
            </div>
          ) : viewMode === 'grid' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {workspaces.map((workspace) => (
                <div key={workspace.id} className="border border-gray-200 rounded-xl p-5 hover:border-blue-300 hover:shadow-md transition-all">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div 
                        className="h-12 w-12 rounded-lg flex items-center justify-center text-white font-bold"
                        style={{ backgroundColor: workspace.color }}
                      >
                        <Building className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-900">{workspace.name}</h3>
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          workspace.role === 'Owner' ? 'bg-blue-100 text-blue-700' :
                          workspace.role === 'Admin' ? 'bg-purple-100 text-purple-700' :
                          'bg-gray-100 text-gray-700'
                        }`}>
                          {workspace.role}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <p className="text-gray-600 text-sm mb-4">{workspace.description}</p>
                  
                  <div className="flex items-center justify-between text-sm text-gray-600 mb-6">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center">
                        <Users className="h-4 w-4 mr-1" />
                        <span>{workspace.members} members</span>
                      </div>
                      <div className="flex items-center">
                        <FolderKanban className="h-4 w-4 mr-1" />
                        <span>{workspace.projects} projects</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex space-x-3">
                    <button 
                      onClick={() => handleEnterWorkspace(workspace.id, workspace.name)}
                      className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
                    >
                      Enter Workspace
                    </button>
                    <button 
                      onClick={() => handleViewDetails(workspace.id)}
                      className="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {workspaces.map((workspace) => (
                <div key={workspace.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                  <div className="flex items-center space-x-4">
                    <div 
                      className="h-10 w-10 rounded-lg flex items-center justify-center text-white font-bold"
                      style={{ backgroundColor: workspace.color }}
                    >
                      <Building className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900">{workspace.name}</h3>
                      <p className="text-sm text-gray-600">{workspace.description}</p>
                    </div>
                  </div>
                  
                  <div className="hidden md:flex items-center space-x-6">
                    <div className="text-center">
                      <div className="font-bold text-gray-900">{workspace.projects}</div>
                      <div className="text-xs text-gray-500">Projects</div>
                    </div>
                    <div className="text-center">
                      <div className="font-bold text-gray-900">{workspace.members}</div>
                      <div className="text-xs text-gray-500">Members</div>
                    </div>
                    <div>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        workspace.role === 'Owner' ? 'bg-blue-100 text-blue-700' :
                        workspace.role === 'Admin' ? 'bg-purple-100 text-purple-700' :
                        'bg-gray-100 text-gray-700'
                      }`}>
                        {workspace.role}
                      </span>
                    </div>
                  </div>
                  
                  <button 
                    onClick={() => handleEnterWorkspace(workspace.id, workspace.name)}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
                  >
                    Enter
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Create Workspace Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Create New Workspace</h2>
              <button 
                onClick={() => setShowCreateModal(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>
            
            <form onSubmit={handleCreateWorkspace} className="space-y-6">
              {/* Workspace Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Workspace Name *
                </label>
                <input
                  type="text"
                  required
                  value={newWorkspace.name}
                  onChange={(e) => setNewWorkspace({...newWorkspace, name: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="e.g., Marketing Team, Development, Design Studio"
                />
              </div>
              
              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  value={newWorkspace.description}
                  onChange={(e) => setNewWorkspace({...newWorkspace, description: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  rows="3"
                  placeholder="Describe what this workspace will be used for..."
                />
              </div>

              {/* Color Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Workspace Color
                </label>
                <div className="flex flex-wrap gap-3">
                  {colorOptions.map((color) => (
                    <button
                      key={color.value}
                      type="button"
                      onClick={() => setNewWorkspace({...newWorkspace, color: color.value})}
                      className={`w-10 h-10 rounded-lg border-2 ${
                        newWorkspace.color === color.value 
                          ? 'border-gray-900 ring-2 ring-offset-2 ring-gray-900' 
                          : 'border-gray-300'
                      }`}
                      style={{ backgroundColor: color.value }}
                      title={color.name}
                    />
                  ))}
                  <button
                    type="button"
                    onClick={() => {
                      // Open color picker or show custom color input
                      const customColor = prompt('Enter hex color code (e.g., #3B82F6):', '#3B82F6');
                      if (customColor && /^#[0-9A-F]{6}$/i.test(customColor)) {
                        setNewWorkspace({...newWorkspace, color: customColor.toUpperCase()});
                      }
                    }}
                    className="w-10 h-10 rounded-lg border-2 border-gray-300 flex items-center justify-center text-gray-500 hover:bg-gray-50"
                    title="Custom color"
                  >
                    <Palette className="h-5 w-5" />
                  </button>
                </div>
                <div className="mt-2 flex items-center">
                  <div 
                    className="w-6 h-6 rounded mr-2 border border-gray-300"
                    style={{ backgroundColor: newWorkspace.color }}
                  />
                  <span className="text-sm text-gray-600">Selected: {newWorkspace.color}</span>
                </div>
              </div>
              
            
              
              {/* Form Actions */}
              <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg font-medium hover:from-blue-700 hover:to-indigo-700"
                >
                  Create Workspace
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Workspaces;