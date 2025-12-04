import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Plus,
  CheckSquare,
  Clock,
  Users,
  MessageSquare,
  Paperclip,
  Filter,
  Search,
  MoreVertical,
  Calendar,
  BarChart3,
  AlertCircle,
  CheckCircle,
  Circle,
  ArrowLeft,
  Settings,
  X,
  CalendarDays,
  User,
  Edit2,
  Trash2,
  GripVertical,
  Star,
  Eye,
  Target,
  Zap,
  Award,
  ChevronRight,
  Send,
  Smile,
  Image,
  ThumbsUp,
  MoreHorizontal
} from 'lucide-react';

const ProjectDetails = () => {
  const { workspaceId, projectId } = useParams();
  
  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: "Design Homepage Mockup",
      description: "Create initial design concepts for homepage",
      status: "todo",
      priority: "high",
      assignees: ["You", "Jane"],
      dueDate: "2024-04-15",
      createdAt: "2024-03-15",
      comments: [
        {
          id: 1,
          userId: 1,
          userName: "You",
          content: "Let's use the new design system for this",
          timestamp: "2024-03-15 10:30",
          likes: 2
        },
        {
          id: 2,
          userId: 2,
          userName: "Jane",
          content: "I'll work on the wireframes first",
          timestamp: "2024-03-15 14:15",
          likes: 1
        }
      ],
      attachments: 2,
      tags: ["design", "ui"],
      estimatedTime: "8h",
      storyPoints: 5
    },
    {
      id: 2,
      title: "Implement Authentication",
      description: "Set up secure login system",
      status: "in_progress",
      priority: "high",
      assignees: ["You"],
      dueDate: "2024-04-10",
      createdAt: "2024-03-14",
      comments: [
        {
          id: 1,
          userId: 1,
          userName: "You",
          content: "Need to integrate OAuth 2.0",
          timestamp: "2024-03-14 09:45",
          likes: 0
        }
      ],
      attachments: 1,
      tags: ["backend", "security"],
      estimatedTime: "12h",
      storyPoints: 8
    }
  ]);

  const [showCreateTaskModal, setShowCreateTaskModal] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  const [newComment, setNewComment] = useState('');
  const [viewMode, setViewMode] = useState('kanban');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPriority, setSelectedPriority] = useState('all');
  const [selectedAssignee, setSelectedAssignee] = useState('all');

  // New Task Form State
  const [newTask, setNewTask] = useState({
    title: '',
    description: '',
    status: 'todo',
    priority: 'medium',
    assignees: [],
    dueDate: '',
    tags: [],
    estimatedTime: '',
    storyPoints: 3
  });

  const availableAssignees = [
    { id: 1, name: "You", role: "Owner" },
    { id: 2, name: "John", role: "Developer" },
    { id: 3, name: "Jane", role: "Designer" },
    { id: 4, name: "Mike", role: "QA" }
  ];

  const currentUser = { id: 1, name: "You" };

  const project = {
    id: projectId,
    name: "Website Redesign",
    description: "Complete redesign of company website",
    progress: Math.round((tasks.filter(t => t.status === 'done').length / tasks.length) * 100),
    stats: {
      total: tasks.length,
      todo: tasks.filter(t => t.status === 'todo').length,
      inProgress: tasks.filter(t => t.status === 'in_progress').length,
      done: tasks.filter(t => t.status === 'done').length,
    },
    deadline: "2024-04-30"
  };

  const handleAddComment = (taskId) => {
    if (!newComment.trim()) return;
    
    const comment = {
      id: Date.now(),
      userId: currentUser.id,
      userName: currentUser.name,
      content: newComment.trim(),
      timestamp: new Date().toLocaleString(),
      likes: 0
    };

    setTasks(tasks.map(task => 
      task.id === taskId 
        ? { ...task, comments: [...task.comments, comment] }
        : task
    ));

    setNewComment('');
  };

  const handleLikeComment = (taskId, commentId) => {
    setTasks(tasks.map(task => 
      task.id === taskId 
        ? { 
            ...task, 
            comments: task.comments.map(comment =>
              comment.id === commentId
                ? { ...comment, likes: comment.likes + 1 }
                : comment
            )
          }
        : task
    ));
  };

  const handleDeleteTask = (taskId) => {
    if (window.confirm('Delete this task?')) {
      setTasks(tasks.filter(task => task.id !== taskId));
      if (selectedTask?.id === taskId) setSelectedTask(null);
    }
  };

  // Handle New Task Form
  const handleCreateTask = () => {
    if (!newTask.title.trim()) {
      alert('Please enter a task title');
      return;
    }

    const task = {
      id: Date.now(),
      title: newTask.title,
      description: newTask.description,
      status: newTask.status,
      priority: newTask.priority,
      assignees: newTask.assignees,
      dueDate: newTask.dueDate,
      createdAt: new Date().toISOString().split('T')[0],
      comments: [],
      attachments: 0,
      tags: newTask.tags,
      estimatedTime: newTask.estimatedTime,
      storyPoints: newTask.storyPoints
    };

    setTasks([...tasks, task]);
    
    // Reset form and close modal
    setNewTask({
      title: '',
      description: '',
      status: 'todo',
      priority: 'medium',
      assignees: [],
      dueDate: '',
      tags: [],
      estimatedTime: '',
      storyPoints: 3
    });
    
    setShowCreateTaskModal(false);
  };

  const handleAssigneeChange = (assigneeName) => {
    setNewTask(prev => {
      const isSelected = prev.assignees.includes(assigneeName);
      if (isSelected) {
        return {
          ...prev,
          assignees: prev.assignees.filter(name => name !== assigneeName)
        };
      } else {
        return {
          ...prev,
          assignees: [...prev.assignees, assigneeName]
        };
      }
    });
  };

  const handleTagInput = (e) => {
    if (e.key === 'Enter' && e.target.value.trim()) {
      const newTag = e.target.value.trim();
      if (!newTask.tags.includes(newTag)) {
        setNewTask(prev => ({
          ...prev,
          tags: [...prev.tags, newTag]
        }));
      }
      e.target.value = '';
    }
  };

  const removeTag = (tagToRemove) => {
    setNewTask(prev => ({
      ...prev,
      tags: prev.tags.filter(tag => tag !== tagToRemove)
    }));
  };

  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         task.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPriority = selectedPriority === 'all' || task.priority === selectedPriority;
    const matchesAssignee = selectedAssignee === 'all' || task.assignees.includes(selectedAssignee);
    
    return matchesSearch && matchesPriority && matchesAssignee;
  });

  const getStatusColor = (status) => {
    switch(status) {
      case 'todo': return 'bg-gray-100 text-gray-700';
      case 'in_progress': return 'bg-blue-100 text-blue-700';
      case 'done': return 'bg-green-100 text-green-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getPriorityColor = (priority) => {
    switch(priority) {
      case 'high': return 'bg-red-500 text-white';
      case 'medium': return 'bg-yellow-500 text-white';
      case 'low': return 'bg-green-500 text-white';
      default: return 'bg-gray-500 text-white';
    }
  };

  const columns = [
    { id: 'todo', title: 'To Do', icon: <Target className="h-4 w-4" />, count: project.stats.todo },
    { id: 'in_progress', title: 'In Progress', icon: <Zap className="h-4 w-4" />, count: project.stats.inProgress },
    { id: 'done', title: 'Done', icon: <Award className="h-4 w-4" />, count: project.stats.done }
  ];

  return (
    <>
      {/* Main Content - Add blur when modal is open */}
      <div className={`min-h-screen bg-gray-50 transition-all duration-300 ${showCreateTaskModal || selectedTask ? 'blur-sm' : ''}`}>
        
        {/* Header */}
        <div className="bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <div className="flex items-center space-x-2 text-sm text-gray-500 mb-2">
                  <Link to={`/layout/workspace/${workspaceId}`} className="hover:text-gray-700 flex items-center">
                    <ArrowLeft className="h-4 w-4 mr-1" />
                    Back
                  </Link>
                  <ChevronRight className="h-3 w-3" />
                  <span>Project</span>
                </div>
                <h1 className="text-2xl md:text-3xl font-bold text-gray-900">{project.name}</h1>
                <p className="text-gray-600 mt-1">{project.description}</p>
              </div>
              
              <div className="flex items-center space-x-3">
                <button className="hidden md:inline-flex items-center px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50">
                  <Settings className="h-4 w-4 mr-2" />
                  Settings
                </button>
                <button 
                  onClick={() => setShowCreateTaskModal(true)}
                  className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  New Task
                </button>
              </div>
            </div>
            
            {/* Stats */}
            <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: "Total Tasks", value: project.stats.total, color: "bg-blue-500" },
                { label: "To Do", value: project.stats.todo, color: "bg-gray-500" },
                { label: "In Progress", value: project.stats.inProgress, color: "bg-yellow-500" },
                { label: "Completed", value: project.stats.done, color: "bg-green-500" }
              ].map((stat, index) => (
                <div key={index} className="bg-white border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">{stat.label}</p>
                      <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                    </div>
                    <div className={`h-10 w-10 rounded-lg ${stat.color} bg-opacity-10 flex items-center justify-center`}>
                      <div className={`${stat.color.replace('bg-', 'text-')}`}>
                        <BarChart3 className="h-5 w-5" />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Progress Bar */}
            <div className="mt-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">Progress</span>
                <span className="text-sm font-bold text-gray-900">{project.progress}%</span>
              </div>
              <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-blue-600 transition-all duration-500 rounded-full"
                  style={{ width: `${project.progress}%` }}
                />
              </div>
              <div className="flex justify-between mt-2 text-xs text-gray-500">
                <span>{project.stats.done} completed</span>
                <span>Deadline: {new Date(project.deadline).toLocaleDateString()}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          
          {/* Controls */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="text-lg font-bold text-gray-900">Tasks</h2>
                <p className="text-gray-600 text-sm">Manage your project tasks</p>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="flex bg-gray-100 rounded-lg p-1">
                  <button 
                    onClick={() => setViewMode('kanban')}
                    className={`px-3 py-1.5 rounded-md text-sm font-medium ${viewMode === 'kanban' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600 hover:text-gray-900'}`}
                  >
                    Board
                  </button>
                  <button 
                    onClick={() => setViewMode('list')}
                    className={`px-3 py-1.5 rounded-md text-sm font-medium ${viewMode === 'list' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600 hover:text-gray-900'}`}
                  >
                    List
                  </button>
                </div>
                
                <button className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 text-sm font-medium">
                  <Filter className="h-4 w-4 inline mr-2" />
                  Filter
                </button>
              </div>
            </div>
            
            {/* Search and Filters */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Search tasks..."
                />
              </div>
              
              <select
                value={selectedPriority}
                onChange={(e) => setSelectedPriority(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="all">All Priorities</option>
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </select>
              
              <select
                value={selectedAssignee}
                onChange={(e) => setSelectedAssignee(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="all">All Assignees</option>
                {availableAssignees.map(assignee => (
                  <option key={assignee.id} value={assignee.name}>{assignee.name}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Task Board/List */}
          {viewMode === 'kanban' ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {columns.map((column) => (
                <div key={column.id} className="bg-white rounded-xl border border-gray-200">
                  <div className="p-4 border-b border-gray-200">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        {column.icon}
                        <h3 className="font-bold text-gray-900">{column.title}</h3>
                      </div>
                      <span className="px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded-full">
                        {column.count}
                      </span>
                    </div>
                  </div>
                  
                  <div className="p-4 space-y-4 min-h-[200px]">
                    {tasks
                      .filter(task => task.status === column.id)
                      .map((task) => (
                        <div 
                          key={task.id} 
                          className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer"
                          onClick={() => setSelectedTask(task)}
                        >
                          <div className="mb-3">
                            <div className="flex items-start justify-between mb-2">
                              <h4 className="font-medium text-gray-900">{task.title}</h4>
                              <div className="flex items-center space-x-1">
                                <span className="text-xs text-gray-500 flex items-center">
                                  <MessageSquare className="h-3 w-3 mr-1" />
                                  {task.comments.length}
                                </span>
                              </div>
                            </div>
                            <p className="text-sm text-gray-600 mb-3">{task.description}</p>
                            
                            <div className="flex items-center justify-between">
                              <span className={`px-2 py-1 text-xs rounded-full ${getPriorityColor(task.priority)}`}>
                                {task.priority}
                              </span>
                              
                              <div className="flex -space-x-2">
                                {task.assignees.map((assignee, idx) => (
                                  <div 
                                    key={idx} 
                                    className="h-6 w-6 rounded-full bg-blue-500 flex items-center justify-center text-white text-xs border border-white"
                                    title={assignee}
                                  >
                                    {assignee.charAt(0)}
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                          
                          <div className="flex items-center justify-between pt-3 border-t border-gray-100 text-xs text-gray-500">
                            <div className="flex items-center space-x-3">
                              {task.dueDate && (
                                <span className="flex items-center">
                                  <Calendar className="h-3 w-3 mr-1" />
                                  {new Date(task.dueDate).toLocaleDateString()}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                    
                    {tasks.filter(t => t.status === column.id).length === 0 && (
                      <div className="h-32 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center text-gray-400">
                        <p className="text-sm">No tasks</p>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-xl border border-gray-200">
              <div className="p-6">
                <div className="space-y-3">
                  {filteredTasks.map((task) => (
                    <div 
                      key={task.id} 
                      className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer"
                      onClick={() => setSelectedTask(task)}
                    >
                      <div className="flex items-start space-x-4 flex-1">
                        <div className={`mt-1 h-5 w-5 rounded-full border flex items-center justify-center ${
                          task.status === 'done' 
                            ? 'bg-green-500 border-green-500' 
                            : 'border-gray-300'
                        }`}>
                          {task.status === 'done' && (
                            <CheckSquare className="h-3 w-3 text-white" />
                          )}
                        </div>
                        
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <div>
                              <h4 className={`font-medium ${task.status === 'done' ? 'text-gray-500 line-through' : 'text-gray-900'}`}>
                                {task.title}
                              </h4>
                              <p className="text-sm text-gray-600 mt-1">{task.description}</p>
                            </div>
                            
                            <div className="flex items-center space-x-2">
                              <span className={`text-xs px-2 py-1 rounded ${getStatusColor(task.status)}`}>
                                {task.status.replace('_', ' ')}
                              </span>
                              <span className={`text-xs px-2 py-1 rounded ${getPriorityColor(task.priority)}`}>
                                {task.priority}
                              </span>
                            </div>
                          </div>
                          
                          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                            {task.dueDate && (
                              <div className="flex items-center">
                                <Calendar className="h-3 w-3 mr-1" />
                                {new Date(task.dueDate).toLocaleDateString()}
                              </div>
                            )}
                            
                            <div className="flex items-center">
                              <Users className="h-3 w-3 mr-1" />
                              {task.assignees.join(', ')}
                            </div>

                            <div className="flex items-center">
                              <MessageSquare className="h-3 w-3 mr-1" />
                              {task.comments.length} comments
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                  
                  {filteredTasks.length === 0 && (
                    <div className="text-center py-12">
                      <div className="h-16 w-16 mx-auto mb-4 rounded-lg bg-blue-100 flex items-center justify-center">
                        <CheckSquare className="h-8 w-8 text-blue-600" />
                      </div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">No tasks found</h3>
                      <p className="text-gray-600 mb-6">Try adjusting your filters</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* New Task Modal */}
      {showCreateTaskModal && (
        <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
          <div 
            className="absolute inset-0 bg-black/50"
            onClick={() => setShowCreateTaskModal(false)}
          />
          
          <div className="relative bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto z-10">
            {/* Header */}
            <div className="sticky top-0 bg-white p-6 border-b border-gray-200 flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-900">Create New Task</h2>
              <button 
                onClick={() => setShowCreateTaskModal(false)}
                className="text-gray-500 hover:text-gray-700 p-1 hover:bg-gray-100 rounded-lg"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            
            {/* Form */}
            <div className="p-6">
              <div className="space-y-6">
                {/* Title */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Task Title <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={newTask.title}
                    onChange={(e) => setNewTask({...newTask, title: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Enter task title"
                    required
                  />
                </div>

                {/* Description */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description
                  </label>
                  <textarea
                    value={newTask.description}
                    onChange={(e) => setNewTask({...newTask, description: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
                    placeholder="Describe the task..."
                    rows="4"
                  />
                </div>

                {/* Status and Priority */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Status
                    </label>
                    <select
                      value={newTask.status}
                      onChange={(e) => setNewTask({...newTask, status: e.target.value})}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="todo">To Do</option>
                      <option value="in_progress">In Progress</option>
                      <option value="done">Done</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Priority
                    </label>
                    <select
                      value={newTask.priority}
                      onChange={(e) => setNewTask({...newTask, priority: e.target.value})}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="low">Low</option>
                      <option value="medium">Medium</option>
                      <option value="high">High</option>
                    </select>
                  </div>
                </div>

                {/* Due Date */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Due Date
                  </label>
                  <input
                    type="date"
                    value={newTask.dueDate}
                    onChange={(e) => setNewTask({...newTask, dueDate: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>

                {/* Assignees */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Assignees
                  </label>
                  <div className="space-y-2">
                    {availableAssignees.map((assignee) => (
                      <label key={assignee.id} className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={newTask.assignees.includes(assignee.name)}
                          onChange={() => handleAssigneeChange(assignee.name)}
                          className="h-4 w-4 text-blue-600 rounded focus:ring-blue-500"
                        />
                        <div className="flex items-center space-x-3">
                          <div className="h-8 w-8 rounded-full bg-blue-500 flex items-center justify-center text-white text-sm font-bold">
                            {assignee.name.charAt(0)}
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">{assignee.name}</p>
                            <p className="text-xs text-gray-500">{assignee.role}</p>
                          </div>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Tags */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Tags
                  </label>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {newTask.tags.map((tag, index) => (
                      <span 
                        key={index} 
                        className="inline-flex items-center px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm"
                      >
                        {tag}
                        <button
                          type="button"
                          onClick={() => removeTag(tag)}
                          className="ml-2 text-blue-500 hover:text-blue-700"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                  <input
                    type="text"
                    onKeyPress={handleTagInput}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Type a tag and press Enter"
                  />
                  <p className="text-xs text-gray-500 mt-2">Press Enter to add a tag</p>
                </div>

                {/* Estimated Time */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Estimated Time
                  </label>
                  <input
                    type="text"
                    value={newTask.estimatedTime}
                    onChange={(e) => setNewTask({...newTask, estimatedTime: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="e.g., 4h, 2 days, 1 week"
                  />
                </div>

                {/* Story Points */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Story Points
                  </label>
                  <div className="flex space-x-2">
                    {[1, 2, 3, 5, 8, 13].map((points) => (
                      <button
                        key={points}
                        type="button"
                        onClick={() => setNewTask({...newTask, storyPoints: points})}
                        className={`flex-1 py-3 rounded-lg border text-center font-medium transition-colors ${
                          newTask.storyPoints === points
                            ? 'bg-blue-600 text-white border-blue-600'
                            : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                        }`}
                      >
                        {points}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              
              {/* Actions */}
              <div className="flex justify-end space-x-3 pt-6 mt-6 border-t border-gray-200">
                <button
                  type="button"
                  onClick={() => setShowCreateTaskModal(false)}
                  className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleCreateTask}
                  className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
                >
                  Create Task
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Task Details Modal with Comments */}
      {selectedTask && (
        <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
          <div 
            className="absolute inset-0 bg-black/50"
            onClick={() => setSelectedTask(null)}
          />
          
          <div className="relative bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-hidden z-10 flex flex-col">
            {/* Header */}
            <div className="p-6 border-b border-gray-200 flex-shrink-0">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-gray-900">{selectedTask.title}</h2>
                  <div className="flex items-center space-x-3 mt-2">
                    <span className={`px-2 py-1 text-xs rounded ${getStatusColor(selectedTask.status)}`}>
                      {selectedTask.status.replace('_', ' ')}
                    </span>
                    <span className={`px-2 py-1 text-xs rounded ${getPriorityColor(selectedTask.priority)}`}>
                      {selectedTask.priority}
                    </span>
                  </div>
                </div>
                <button 
                  onClick={() => setSelectedTask(null)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>
            
            {/* Content */}
            <div className="flex-1 overflow-hidden flex flex-col md:flex-row">
              {/* Left Panel - Task Details */}
              <div className="md:w-2/5 border-r border-gray-200 overflow-y-auto p-6">
                <div className="space-y-6">
                  <div>
                    <h3 className="text-sm font-medium text-gray-700 mb-2">Description</h3>
                    <p className="text-gray-900 bg-gray-50 p-3 rounded-lg">{selectedTask.description}</p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <h3 className="text-sm font-medium text-gray-700 mb-2">Due Date</h3>
                      <p className="text-gray-900">
                        {selectedTask.dueDate ? new Date(selectedTask.dueDate).toLocaleDateString() : 'Not set'}
                      </p>
                    </div>
                    
                    <div>
                      <h3 className="text-sm font-medium text-gray-700 mb-2">Estimated Time</h3>
                      <p className="text-gray-900">{selectedTask.estimatedTime || 'Not set'}</p>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-sm font-medium text-gray-700 mb-2">Assigned To</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedTask.assignees.map((assignee, index) => (
                        <span key={index} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-lg text-sm">
                          {assignee}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  {selectedTask.tags.length > 0 && (
                    <div>
                      <h3 className="text-sm font-medium text-gray-700 mb-2">Tags</h3>
                      <div className="flex flex-wrap gap-2">
                        {selectedTask.tags.map((tag, index) => (
                          <span key={index} className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
              
              {/* Right Panel - Comments */}
              <div className="md:w-3/5 flex flex-col">
                {/* Comments Header */}
                <div className="p-6 border-b border-gray-200 flex-shrink-0">
                  <h3 className="font-medium text-gray-900">Comments ({selectedTask.comments.length})</h3>
                </div>
                
                {/* Comments List */}
                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                  {selectedTask.comments.length === 0 ? (
                    <div className="text-center py-12">
                      <MessageSquare className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                      <p className="text-gray-500">No comments yet. Start the conversation!</p>
                    </div>
                  ) : (
                    selectedTask.comments.map((comment) => (
                      <div key={comment.id} className="flex space-x-3">
                        <div className="h-8 w-8 rounded-full bg-blue-500 flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                          {comment.userName.charAt(0)}
                        </div>
                        
                        <div className="flex-1">
                          <div className="bg-gray-50 rounded-lg p-4">
                            <div className="flex items-center justify-between mb-2">
                              <div>
                                <span className="font-medium text-gray-900">{comment.userName}</span>
                                <span className="text-xs text-gray-500 ml-2">{comment.timestamp}</span>
                              </div>
                              
                              <button 
                                onClick={() => handleLikeComment(selectedTask.id, comment.id)}
                                className="flex items-center text-xs text-gray-500 hover:text-blue-600"
                              >
                                <ThumbsUp className="h-3 w-3 mr-1" />
                                {comment.likes}
                              </button>
                            </div>
                            
                            <p className="text-gray-700">{comment.content}</p>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
                
                {/* Comment Input */}
                <div className="border-t border-gray-200 p-6 flex-shrink-0">
                  <div className="flex space-x-3">
                    <div className="h-10 w-10 rounded-full bg-blue-500 flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                      {currentUser.name.charAt(0)}
                    </div>
                    
                    <div className="flex-1">
                      <textarea
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                        placeholder="Add a comment..."
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
                        rows="2"
                      />
                      
                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center space-x-2">
                          <button className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100">
                            <Image className="h-4 w-4" />
                          </button>
                          <button className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100">
                            <Smile className="h-4 w-4" />
                          </button>
                        </div>
                        
                        <button
                          onClick={() => handleAddComment(selectedTask.id)}
                          disabled={!newComment.trim()}
                          className={`px-4 py-2 rounded-lg font-medium flex items-center ${
                            newComment.trim()
                              ? 'bg-blue-600 text-white hover:bg-blue-700'
                              : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                          }`}
                        >
                          <Send className="h-4 w-4 mr-2" />
                          Comment
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Footer Actions */}
            <div className="border-t border-gray-200 p-6 flex-shrink-0">
              <div className="flex justify-between items-center">
                <button
                  onClick={() => {
                    handleDeleteTask(selectedTask.id);
                  }}
                  className="px-4 py-2 border border-red-300 text-red-600 rounded-lg hover:bg-red-50"
                >
                  <Trash2 className="h-4 w-4 inline mr-2" />
                  Delete Task
                </button>
                
                <div className="flex space-x-3">
                  {selectedTask.status === 'todo' && (
                    <button 
                      onClick={() => {
                        setTasks(tasks.map(t => 
                          t.id === selectedTask.id ? { ...t, status: 'in_progress' } : t
                        ));
                        setSelectedTask({...selectedTask, status: 'in_progress'});
                      }}
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                    >
                      Start Task
                    </button>
                  )}
                  
                  {selectedTask.status === 'in_progress' && (
                    <button 
                      onClick={() => {
                        setTasks(tasks.map(t => 
                          t.id === selectedTask.id ? { ...t, status: 'done' } : t
                        ));
                        setSelectedTask({...selectedTask, status: 'done'});
                      }}
                      className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                    >
                      Mark as Done
                    </button>
                  )}
                  
                  <button
                    onClick={() => setSelectedTask(null)}
                    className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ProjectDetails;