import React, { useState } from 'react';
import { 
  Save, 
  Trash2, 
  Building, 
  Users, 
  Palette,
  Lock,
  Bell,
  Globe,
  Download,
  Upload,
  Shield,
  Eye,
  EyeOff,
  Key,
  Mail,
  User,
  CheckCircle,
  XCircle,
  Edit,
  Camera,
  AlertCircle,
  ChevronRight
} from 'lucide-react';

const Settings = () => {
  const [workspace, setWorkspace] = useState({
    id: 1,
    name: "Development Team",
    description: "Software development projects and team collaboration",
    color: "#4F46E5", // indigo
    visibility: "private",
    createdAt: "2024-01-15",
    lastUpdated: "2024-03-20",
    members: 12,
    projects: 8
  });

  const [notifications, setNotifications] = useState({
    emailUpdates: true,
    projectAssignments: true,
    dueDateReminders: true,
    weeklyReports: false,
    mentionNotifications: true,
    teamActivity: true
  });

  const [security, setSecurity] = useState({
    twoFactorAuth: false,
    sessionTimeout: "24h",
    ipWhitelist: false,
    loginNotifications: true
  });

  const [activeTab, setActiveTab] = useState('general');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [saving, setSaving] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [errors, setErrors] = useState({});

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

  const handleInputChange = (field, value) => {
    setWorkspace({ ...workspace, [field]: value });
    setErrors({ ...errors, [field]: '' });
  };

  const handleNotificationChange = (field) => {
    setNotifications({ ...notifications, [field]: !notifications[field] });
  };

  const handleSecurityChange = (field, value) => {
    setSecurity({ ...security, [field]: value });
  };

  const validateForm = () => {
    const newErrors = {};
    if (!workspace.name.trim()) newErrors.name = 'Workspace name is required';
    if (workspace.name.length > 50) newErrors.name = 'Name must be less than 50 characters';
    if (workspace.description.length > 200) newErrors.description = 'Description must be less than 200 characters';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = () => {
    if (!validateForm()) return;
    
    setSaving(true);
    // Simulate API call
    setTimeout(() => {
      setWorkspace({
        ...workspace,
        lastUpdated: new Date().toISOString().split('T')[0]
      });
      setSaving(false);
      setSuccessMessage('Settings saved successfully!');
      setTimeout(() => setSuccessMessage(''), 3000);
    }, 1000);
  };

  const handleDeleteWorkspace = () => {
    // API call to delete workspace
    console.log('Deleting workspace:', workspace.id);
    setShowDeleteConfirm(false);
    // In real app, navigate away or show confirmation
  };

  const handleExportData = () => {
    const data = {
      workspace,
      settings: { notifications, security },
      exportedAt: new Date().toISOString()
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${workspace.name.replace(/\s+/g, '_')}_settings.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const tabs = [
    { id: 'general', label: 'General', icon: Building },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'danger', label: 'Danger Zone', icon: AlertCircle }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Workspace Settings</h1>
          <p className="text-gray-600 mt-2">Manage your workspace configuration and preferences</p>
        </div>
        <div className="flex items-center space-x-3 mt-4 md:mt-0">
          <button 
            onClick={handleExportData}
            className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium flex items-center"
          >
            <Download className="h-4 w-4 mr-2" />
            Export Settings
          </button>
          <button 
            onClick={handleSave}
            disabled={saving}
            className="px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg font-medium hover:from-blue-700 hover:to-indigo-700 transition-all flex items-center disabled:opacity-50"
          >
            {saving ? (
              <>
                <div className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                Saving...
              </>
            ) : (
              <>
                <Save className="h-4 w-4 mr-2" />
                Save Changes
              </>
            )}
          </button>
        </div>
      </div>

      {/* Success Message */}
      {successMessage && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-center">
          <CheckCircle className="h-5 w-5 text-green-600 mr-3" />
          <span className="text-green-800">{successMessage}</span>
        </div>
      )}

      {/* Main Content */}
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Sidebar Tabs */}
        <div className="lg:w-64">
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-4">
            <div className="space-y-1">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-lg text-left transition-colors ${
                      activeTab === tab.id
                        ? 'bg-blue-50 text-blue-700'
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center">
                      <Icon className="h-5 w-5 mr-3" />
                      <span className="font-medium">{tab.label}</span>
                    </div>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Workspace Info Card */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 mt-6">
            <div className="flex items-center space-x-3 mb-4">
              <div 
                className="h-12 w-12 rounded-lg flex items-center justify-center text-white font-bold"
                style={{ backgroundColor: workspace.color }}
              >
                {workspace.name.charAt(0)}
              </div>
              <div>
                <h3 className="font-bold text-gray-900">{workspace.name}</h3>
                <p className="text-sm text-gray-600">{workspace.members} members</p>
              </div>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Created</span>
                <span className="font-medium">{new Date(workspace.createdAt).toLocaleDateString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Last Updated</span>
                <span className="font-medium">{new Date(workspace.lastUpdated).toLocaleDateString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Projects</span>
                <span className="font-medium">{workspace.projects}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Visibility</span>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  workspace.visibility === 'private' 
                    ? 'bg-blue-100 text-blue-700' 
                    : 'bg-green-100 text-green-700'
                }`}>
                  {workspace.visibility.charAt(0).toUpperCase() + workspace.visibility.slice(1)}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Settings Content */}
        <div className="flex-1">
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            {/* General Settings */}
            {activeTab === 'general' && (
              <div className="p-6 space-y-6">
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-6">General Settings</h3>
                  
                  <div className="space-y-6">
                    {/* Workspace Name */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Workspace Name *
                      </label>
                      <input
                        type="text"
                        value={workspace.name}
                        onChange={(e) => handleInputChange('name', e.target.value)}
                        className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                          errors.name ? 'border-red-300' : 'border-gray-300'
                        }`}
                        placeholder="Enter workspace name"
                      />
                      {errors.name && (
                        <p className="mt-1 text-sm text-red-600">{errors.name}</p>
                      )}
                      <p className="mt-1 text-sm text-gray-500">
                        This is the name that will be displayed to all members
                      </p>
                    </div>

                    {/* Description */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Description
                      </label>
                      <textarea
                        value={workspace.description}
                        onChange={(e) => handleInputChange('description', e.target.value)}
                        rows="3"
                        className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                          errors.description ? 'border-red-300' : 'border-gray-300'
                        }`}
                        placeholder="Describe what this workspace is for"
                      />
                      {errors.description && (
                        <p className="mt-1 text-sm text-red-600">{errors.description}</p>
                      )}
                      <p className="mt-1 text-sm text-gray-500">
                        {workspace.description.length}/200 characters
                      </p>
                    </div>

                    {/* Color Selection */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Workspace Color
                      </label>
                      <div className="flex flex-wrap gap-3">
                        {colorOptions.map((color) => (
                          <button
                            key={color.value}
                            onClick={() => handleInputChange('color', color.value)}
                            className={`w-10 h-10 rounded-lg border-2 ${
                              workspace.color === color.value 
                                ? 'border-gray-900 ring-2 ring-offset-2 ring-gray-900' 
                                : 'border-gray-300'
                            }`}
                            style={{ backgroundColor: color.value }}
                            title={color.name}
                          />
                        ))}
                        <button
                          onClick={() => setShowColorPicker(!showColorPicker)}
                          className="w-10 h-10 rounded-lg border-2 border-gray-300 flex items-center justify-center text-gray-500 hover:bg-gray-50"
                          title="Custom color"
                        >
                          <Palette className="h-5 w-5" />
                        </button>
                      </div>
                      {showColorPicker && (
                        <div className="mt-3">
                          <input
                            type="color"
                            value={workspace.color}
                            onChange={(e) => handleInputChange('color', e.target.value)}
                            className="w-full h-10"
                          />
                        </div>
                      )}
                    </div>

                    {/* Visibility */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-3">
                        Visibility
                      </label>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <label className={`border rounded-lg p-4 cursor-pointer transition-all ${
                          workspace.visibility === 'private'
                            ? 'border-blue-500 bg-blue-50 ring-2 ring-blue-100'
                            : 'border-gray-300 hover:border-gray-400'
                        }`}>
                          <input
                            type="radio"
                            name="visibility"
                            value="private"
                            checked={workspace.visibility === 'private'}
                            onChange={(e) => handleInputChange('visibility', e.target.value)}
                            className="sr-only"
                          />
                          <div className="flex items-center">
                            <Lock className="h-5 w-5 text-gray-600 mr-3" />
                            <div>
                              <div className="font-medium text-gray-900">Private</div>
                              <div className="text-sm text-gray-600">Only invited members can join</div>
                            </div>
                          </div>
                        </label>
                        <label className={`border rounded-lg p-4 cursor-pointer transition-all ${
                          workspace.visibility === 'public'
                            ? 'border-blue-500 bg-blue-50 ring-2 ring-blue-100'
                            : 'border-gray-300 hover:border-gray-400'
                        }`}>
                          <input
                            type="radio"
                            name="visibility"
                            value="public"
                            checked={workspace.visibility === 'public'}
                            onChange={(e) => handleInputChange('visibility', e.target.value)}
                            className="sr-only"
                          />
                          <div className="flex items-center">
                            <Globe className="h-5 w-5 text-gray-600 mr-3" />
                            <div>
                              <div className="font-medium text-gray-900">Public</div>
                              <div className="text-sm text-gray-600">Anyone can join with link</div>
                            </div>
                          </div>
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Notifications Settings */}
            {activeTab === 'notifications' && (
              <div className="p-6 space-y-6">
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-6">Notification Preferences</h3>
                  
                  <div className="space-y-4">
                    {Object.entries(notifications).map(([key, value]) => (
                      <div key={key} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                        <div>
                          <div className="font-medium text-gray-900">
                            {key.split(/(?=[A-Z])/).join(' ').replace(/^\w/, c => c.toUpperCase())}
                          </div>
                          <div className="text-sm text-gray-600">
                            {key === 'emailUpdates' && 'Receive email updates about workspace activity'}
                            {key === 'projectAssignments' && 'Get notified when assigned to new projects'}
                            {key === 'dueDateReminders' && 'Reminders for upcoming task deadlines'}
                            {key === 'weeklyReports' && 'Weekly summary of workspace activity'}
                            {key === 'mentionNotifications' && 'Notifications when mentioned in comments'}
                            {key === 'teamActivity' && 'Updates on team member activities'}
                          </div>
                        </div>
                        <button
                          onClick={() => handleNotificationChange(key)}
                          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                            value ? 'bg-blue-600' : 'bg-gray-300'
                          }`}
                        >
                          <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                            value ? 'translate-x-6' : 'translate-x-1'
                          }`} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Security Settings */}
            {activeTab === 'security' && (
              <div className="p-6 space-y-6">
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-6">Security Settings</h3>
                  
                  <div className="space-y-6">
                    {/* Two-Factor Authentication */}
                    <div className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <Key className="h-5 w-5 text-gray-600 mr-3" />
                          <div>
                            <div className="font-medium text-gray-900">Two-Factor Authentication</div>
                            <div className="text-sm text-gray-600">Add an extra layer of security</div>
                          </div>
                        </div>
                        <button
                          onClick={() => handleSecurityChange('twoFactorAuth', !security.twoFactorAuth)}
                          className={`px-4 py-2 rounded-lg font-medium ${
                            security.twoFactorAuth 
                              ? 'bg-green-100 text-green-700' 
                              : 'bg-gray-100 text-gray-700'
                          }`}
                        >
                          {security.twoFactorAuth ? 'Enabled' : 'Enable'}
                        </button>
                      </div>
                    </div>

                    {/* Session Timeout */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Session Timeout
                      </label>
                      <select
                        value={security.sessionTimeout}
                        onChange={(e) => handleSecurityChange('sessionTimeout', e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      >
                        <option value="1h">1 hour</option>
                        <option value="4h">4 hours</option>
                        <option value="8h">8 hours</option>
                        <option value="24h">24 hours</option>
                        <option value="7d">7 days</option>
                      </select>
                    </div>

                    {/* IP Whitelist */}
                    <div className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <Shield className="h-5 w-5 text-gray-600 mr-3" />
                          <div>
                            <div className="font-medium text-gray-900">IP Address Whitelist</div>
                            <div className="text-sm text-gray-600">Restrict access to specific IP addresses</div>
                          </div>
                        </div>
                        <button
                          onClick={() => handleSecurityChange('ipWhitelist', !security.ipWhitelist)}
                          className={`px-4 py-2 rounded-lg font-medium ${
                            security.ipWhitelist 
                              ? 'bg-green-100 text-green-700' 
                              : 'bg-gray-100 text-gray-700'
                          }`}
                        >
                          {security.ipWhitelist ? 'Enabled' : 'Enable'}
                        </button>
                      </div>
                    </div>

                    {/* Login Notifications */}
                    <div className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <Bell className="h-5 w-5 text-gray-600 mr-3" />
                          <div>
                            <div className="font-medium text-gray-900">Login Notifications</div>
                            <div className="text-sm text-gray-600">Get notified for new logins</div>
                          </div>
                        </div>
                        <button
                          onClick={() => handleSecurityChange('loginNotifications', !security.loginNotifications)}
                          className="relative inline-flex h-6 w-11 items-center rounded-full transition-colors bg-blue-600"
                        >
                          <span className="inline-block h-4 w-4 transform rounded-full bg-white translate-x-6" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Danger Zone */}
            {activeTab === 'danger' && (
              <div className="p-6 space-y-6">
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-6">Danger Zone</h3>
                  
                  <div className="space-y-6">
                    {/* Transfer Ownership */}
                    <div className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-medium text-gray-900">Transfer Ownership</div>
                          <div className="text-sm text-gray-600">Transfer this workspace to another member</div>
                        </div>
                        <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium">
                          Transfer
                        </button>
                      </div>
                    </div>

                    {/* Archive Workspace */}
                    <div className="border border-yellow-200 bg-yellow-50 rounded-lg p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-medium text-yellow-900">Archive Workspace</div>
                          <div className="text-sm text-yellow-700">Hide workspace and make it read-only</div>
                        </div>
                        <button className="px-4 py-2 border border-yellow-300 text-yellow-700 rounded-lg hover:bg-yellow-100 font-medium">
                          Archive
                        </button>
                      </div>
                    </div>

                    {/* Delete Workspace */}
                    <div className="border border-red-200 bg-red-50 rounded-lg p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-medium text-red-900">Delete Workspace</div>
                          <div className="text-sm text-red-700">Permanently delete this workspace and all its data</div>
                        </div>
                        <button 
                          onClick={() => setShowDeleteConfirm(true)}
                          className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 font-medium flex items-center"
                        >
                          <Trash2 className="h-4 w-4 mr-2" />
                          Delete Workspace
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-md w-full p-6">
            <div className="text-center mb-6">
              <div className="h-12 w-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <AlertCircle className="h-6 w-6 text-red-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Delete Workspace</h3>
              <p className="text-gray-600">
                Are you sure you want to delete <strong>{workspace.name}</strong>? This action cannot be undone and all data will be permanently lost.
              </p>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
              <div className="flex">
                <AlertCircle className="h-5 w-5 text-yellow-600 mr-3 flex-shrink-0" />
                <div className="text-sm text-yellow-800">
                  <strong>Warning:</strong> This will delete all projects, tasks, files, and member data associated with this workspace.
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <label className="block">
                <div className="text-sm font-medium text-gray-700 mb-2">
                  Type <strong>{workspace.name}</strong> to confirm
                </div>
                <input
                  type="text"
                  placeholder={workspace.name}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  id="confirmDeleteInput"
                />
              </label>
            </div>

            <div className="flex space-x-3 mt-8 pt-6 border-t border-gray-200">
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={handleDeleteWorkspace}
                className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 font-medium"
              >
                Delete Workspace
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Settings;