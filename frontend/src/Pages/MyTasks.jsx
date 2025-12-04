import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  Plus, 
  Calendar,
  Clock,
  CheckCircle,
  Circle,
  AlertCircle,
  Flag,
  User,
  MoreVertical,
  ChevronDown,
  ChevronUp,
  Star,
  StarOff,
  Edit,
  Trash2,
  CheckSquare,
  Square,
  TrendingUp,
  Bell,
  CalendarDays,
  ListTodo
} from 'lucide-react';

const MyTasks = () => {
  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: "Design dashboard mockups",
      description: "Create wireframes and mockups for the new analytics dashboard",
      project: "Website Redesign",
      dueDate: "2024-04-15",
      priority: "high",
      status: "todo",
      assignedTo: "You",
      timeEstimate: "8h",
      tags: ["Design", "UI/UX"],
      isFavorite: true,
      subtasks: [
        { id: 1, title: "Research dashboard trends", completed: true },
        { id: 2, title: "Create wireframes", completed: true },
        { id: 3, title: "Design mockups", completed: false }
      ]
    },
    {
      id: 2,
      title: "Implement user authentication",
      description: "Set up JWT authentication for the new API endpoints",
      project: "Mobile App",
      dueDate: "2024-04-12",
      priority: "medium",
      status: "in-progress",
      assignedTo: "You",
      timeEstimate: "6h",
      tags: ["Backend", "Security"],
      isFavorite: false,
      subtasks: [
        { id: 1, title: "Set up JWT middleware", completed: true },
        { id: 2, title: "Create login endpoint", completed: true },
        { id: 3, title: "Implement refresh tokens", completed: false }
      ]
    },
    {
      id: 3,
      title: "Write API documentation",
      description: "Document all new API endpoints with examples",
      project: "API Development",
      dueDate: "2024-04-10",
      priority: "low",
      status: "todo",
      assignedTo: "You",
      timeEstimate: "4h",
      tags: ["Documentation"],
      isFavorite: true,
      subtasks: []
    },
    {
      id: 4,
      title: "Code review for PR #245",
      description: "Review pull request for new user profile feature",
      project: "Backend Services",
      dueDate: "2024-04-08",
      priority: "medium",
      status: "completed",
      assignedTo: "You",
      timeEstimate: "2h",
      tags: ["Code Review", "Backend"],
      isFavorite: false,
      subtasks: []
    },
    {
      id: 5,
      title: "Team meeting preparation",
      description: "Prepare agenda and materials for weekly team sync",
      project: "Team Coordination",
      dueDate: "2024-04-05",
      priority: "low",
      status: "completed",
      assignedTo: "You",
      timeEstimate: "3h",
      tags: ["Meeting"],
      isFavorite: false,
      subtasks: []
    },
    {
      id: 6,
      title: "Performance optimization",
      description: "Optimize database queries for user analytics",
      project: "Performance",
      dueDate: "2024-04-20",
      priority: "high",
      status: "todo",
      assignedTo: "You",
      timeEstimate: "10h",
      tags: ["Optimization", "Database"],
      isFavorite: true,
      subtasks: []
    }
  ]);

  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [showCompleted, setShowCompleted] = useState(true);
  const [expandedTask, setExpandedTask] = useState(null);
  const [showNewTaskModal, setShowNewTaskModal] = useState(false);

  const filteredTasks = tasks.filter(task => {
    const matchesStatus = filter === 'all' || task.status === filter;
    const matchesSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         task.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         task.project.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCompleted = showCompleted || task.status !== 'completed';
    
    return matchesStatus && matchesSearch && matchesCompleted;
  });

  const toggleTaskStatus = (taskId) => {
    setTasks(tasks.map(task => {
      if (task.id === taskId) {
        return {
          ...task,
          status: task.status === 'completed' ? 'todo' : 'completed'
        };
      }
      return task;
    }));
  };

  const toggleFavorite = (taskId) => {
    setTasks(tasks.map(task => {
      if (task.id === taskId) {
        return { ...task, isFavorite: !task.isFavorite };
      }
      return task;
    }));
  };

  const toggleSubtask = (taskId, subtaskId) => {
    setTasks(tasks.map(task => {
      if (task.id === taskId) {
        return {
          ...task,
          subtasks: task.subtasks.map(subtask => 
            subtask.id === subtaskId 
              ? { ...subtask, completed: !subtask.completed }
              : subtask
          )
        };
      }
      return task;
    }));
  };

  const deleteTask = (taskId) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      setTasks(tasks.filter(task => task.id !== taskId));
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-700 border-red-200';
      case 'medium': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'low': return 'bg-green-100 text-green-700 border-green-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed': return <CheckCircle className="h-5 w-5 text-green-600" />;
      case 'in-progress': return <AlertCircle className="h-5 w-5 text-blue-600" />;
      default: return <Circle className="h-5 w-5 text-gray-400" />;
    }
  };

  const stats = {
    total: tasks.length,
    completed: tasks.filter(t => t.status === 'completed').length,
    inProgress: tasks.filter(t => t.status === 'in-progress').length,
    overdue: tasks.filter(t => new Date(t.dueDate) < new Date() && t.status !== 'completed').length,
    favorite: tasks.filter(t => t.isFavorite).length
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">My Tasks</h1>
          <p className="text-gray-600 mt-2">Manage your personal tasks and deadlines</p>
        </div>
        <div className="flex items-center space-x-3 mt-4 md:mt-0">
          <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium flex items-center">
            <CalendarDays className="h-4 w-4 mr-2" />
            Calendar View
          </button>
          <button 
            onClick={() => setShowNewTaskModal(true)}
            className="px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg font-medium hover:from-blue-700 hover:to-indigo-700 transition-all flex items-center"
          >
            <Plus className="h-4 w-4 mr-2" />
            New Task
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Tasks</p>
              <h3 className="text-2xl font-bold text-gray-900 mt-1">{stats.total}</h3>
            </div>
            <div className="h-10 w-10 rounded-lg bg-blue-100 flex items-center justify-center">
              <ListTodo className="h-5 w-5 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Completed</p>
              <h3 className="text-2xl font-bold text-gray-900 mt-1">{stats.completed}</h3>
            </div>
            <div className="h-10 w-10 rounded-lg bg-green-100 flex items-center justify-center">
              <CheckCircle className="h-5 w-5 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">In Progress</p>
              <h3 className="text-2xl font-bold text-gray-900 mt-1">{stats.inProgress}</h3>
            </div>
            <div className="h-10 w-10 rounded-lg bg-yellow-100 flex items-center justify-center">
              <AlertCircle className="h-5 w-5 text-yellow-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Overdue</p>
              <h3 className="text-2xl font-bold text-gray-900 mt-1">{stats.overdue}</h3>
            </div>
            <div className="h-10 w-10 rounded-lg bg-red-100 flex items-center justify-center">
              <Bell className="h-5 w-5 text-red-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Favorites</p>
              <h3 className="text-2xl font-bold text-gray-900 mt-1">{stats.favorite}</h3>
            </div>
            <div className="h-10 w-10 rounded-lg bg-purple-100 flex items-center justify-center">
              <Star className="h-5 w-5 text-purple-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between space-y-4 md:space-y-0">
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-lg font-medium ${filter === 'all' ? 'bg-blue-100 text-blue-700' : 'text-gray-600 hover:bg-gray-100'}`}
            >
              All Tasks
            </button>
            <button
              onClick={() => setFilter('todo')}
              className={`px-4 py-2 rounded-lg font-medium ${filter === 'todo' ? 'bg-gray-100 text-gray-700' : 'text-gray-600 hover:bg-gray-100'}`}
            >
              To Do
            </button>
            <button
              onClick={() => setFilter('in-progress')}
              className={`px-4 py-2 rounded-lg font-medium ${filter === 'in-progress' ? 'bg-yellow-100 text-yellow-700' : 'text-gray-600 hover:bg-gray-100'}`}
            >
              In Progress
            </button>
            <button
              onClick={() => setFilter('completed')}
              className={`px-4 py-2 rounded-lg font-medium ${filter === 'completed' ? 'bg-green-100 text-green-700' : 'text-gray-600 hover:bg-gray-100'}`}
            >
              Completed
            </button>
          </div>

          <div className="flex items-center space-x-4">
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={showCompleted}
                onChange={() => setShowCompleted(!showCompleted)}
                className="h-4 w-4 text-blue-600 rounded"
              />
              <span className="ml-2 text-sm text-gray-700">Show completed</span>
            </label>

            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search tasks..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <button className="px-3 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 flex items-center">
              <Filter className="h-4 w-4 mr-2" />
              Sort
            </button>
          </div>
        </div>
      </div>

      {/* Tasks List */}
      <div className="space-y-4">
        {filteredTasks.length === 0 ? (
          <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
            <ListTodo className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No tasks found</h3>
            <p className="text-gray-600 mb-6">Try adjusting your filters or create a new task</p>
            <button 
              onClick={() => setShowNewTaskModal(true)}
              className="px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg font-medium hover:from-blue-700 hover:to-indigo-700"
            >
              <Plus className="h-5 w-5 inline mr-2" />
              Create New Task
            </button>
          </div>
        ) : (
          filteredTasks.map((task) => (
            <div 
              key={task.id} 
              className={`bg-white rounded-xl border ${
                task.status === 'completed' ? 'border-green-200' : 
                task.priority === 'high' ? 'border-red-200' : 
                'border-gray-200'
              } p-6 shadow-sm hover:shadow-md transition-all`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-4 flex-1">
                  <button 
                    onClick={() => toggleTaskStatus(task.id)}
                    className="mt-1"
                  >
                    {getStatusIcon(task.status)}
                  </button>
                  
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className={`font-bold text-gray-900 ${task.status === 'completed' ? 'line-through text-gray-500' : ''}`}>
                          {task.title}
                        </h3>
                        <p className="text-gray-600 text-sm mt-1">{task.description}</p>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <button 
                          onClick={() => toggleFavorite(task.id)}
                          className="p-1 hover:bg-yellow-50 rounded"
                        >
                          {task.isFavorite ? (
                            <Star className="h-5 w-5 text-yellow-500 fill-current" />
                          ) : (
                            <Star className="h-5 w-5 text-gray-400" />
                          )}
                        </button>
                        <button className="p-1 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded">
                          <MoreVertical className="h-5 w-5" />
                        </button>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 mt-4">
                      <span className={`text-xs px-2 py-1 rounded-full border ${getPriorityColor(task.priority)}`}>
                        <Flag className="h-3 w-3 inline mr-1" />
                        {task.priority} priority
                      </span>
                      
                      <span className="text-xs px-2 py-1 rounded-full bg-gray-100 text-gray-700 border border-gray-200">
                        <User className="h-3 w-3 inline mr-1" />
                        {task.project}
                      </span>
                      
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        new Date(task.dueDate) < new Date() && task.status !== 'completed'
                          ? 'bg-red-100 text-red-700 border-red-200'
                          : 'bg-blue-100 text-blue-700 border-blue-200'
                      }`}>
                        <Calendar className="h-3 w-3 inline mr-1" />
                        Due {new Date(task.dueDate).toLocaleDateString()}
                      </span>
                      
                      <span className="text-xs px-2 py-1 rounded-full bg-purple-100 text-purple-700 border border-purple-200">
                        <Clock className="h-3 w-3 inline mr-1" />
                        {task.timeEstimate}
                      </span>

                      {task.tags.map((tag, index) => (
                        <span key={index} className="text-xs px-2 py-1 rounded-full bg-gray-100 text-gray-700">
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Subtasks */}
                    {task.subtasks.length > 0 && (
                      <div className="mt-4">
                        <button 
                          onClick={() => setExpandedTask(expandedTask === task.id ? null : task.id)}
                          className="flex items-center text-sm text-gray-600 hover:text-gray-900"
                        >
                          {expandedTask === task.id ? (
                            <ChevronUp className="h-4 w-4 mr-1" />
                          ) : (
                            <ChevronDown className="h-4 w-4 mr-1" />
                          )}
                          {task.subtasks.filter(st => st.completed).length} of {task.subtasks.length} subtasks completed
                        </button>
                        
                        {expandedTask === task.id && (
                          <div className="mt-3 space-y-2 pl-4">
                            {task.subtasks.map((subtask) => (
                              <div key={subtask.id} className="flex items-center">
                                <button 
                                  onClick={() => toggleSubtask(task.id, subtask.id)}
                                  className="mr-2"
                                >
                                  {subtask.completed ? (
                                    <CheckSquare className="h-4 w-4 text-green-600" />
                                  ) : (
                                    <Square className="h-4 w-4 text-gray-400" />
                                  )}
                                </button>
                                <span className={`text-sm ${subtask.completed ? 'line-through text-gray-500' : 'text-gray-700'}`}>
                                  {subtask.title}
                                </span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    )}

                    {/* Action Buttons */}
                    <div className="flex items-center space-x-3 mt-6 pt-4 border-t border-gray-200">
                      <button className="px-3 py-1 text-sm text-blue-600 hover:bg-blue-50 rounded-lg">
                        <Edit className="h-4 w-4 inline mr-1" />
                        Edit
                      </button>
                      <button 
                        onClick={() => deleteTask(task.id)}
                        className="px-3 py-1 text-sm text-red-600 hover:bg-red-50 rounded-lg"
                      >
                        <Trash2 className="h-4 w-4 inline mr-1" />
                        Delete
                      </button>
                      <button className="px-3 py-1 text-sm text-green-600 hover:bg-green-50 rounded-lg">
                        <TrendingUp className="h-4 w-4 inline mr-1" />
                        Start Working
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* New Task Modal */}
      {showNewTaskModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-900">Create New Task</h3>
              <button 
                onClick={() => setShowNewTaskModal(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>
            
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Task Title *
                </label>
                <input
                  type="text"
                  required
                  placeholder="What needs to be done?"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  placeholder="Add more details about this task..."
                  rows="3"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Due Date
                  </label>
                  <input
                    type="date"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Priority
                  </label>
                  <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Project
                </label>
                <input
                  type="text"
                  placeholder="Assign to project"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              
              <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
                <button
                  type="button"
                  onClick={() => setShowNewTaskModal(false)}
                  className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-gradient-to from-blue-600 to-indigo-600 text-white rounded-lg font-medium hover:from-blue-700 hover:to-indigo-700"
                >
                  Create Task
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyTasks;