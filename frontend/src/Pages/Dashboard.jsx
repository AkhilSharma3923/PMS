import React from 'react';
import {
  TrendingUp,
  Users,
  FolderKanban,
  Clock,
  CheckCircle,
  AlertCircle,
  Calendar,
  BarChart3,
  FileText,
  MessageSquare,
  ArrowUpRight,
  ArrowDownRight,
  MoreVertical,
  Plus,
  ChevronRight
} from 'lucide-react';

const Dashboard = () => {
  // Stats data
  const stats = [
    {
      title: "Active Projects",
      value: "24",
      change: "+12%",
      trend: "up",
      icon: <FolderKanban className="h-5 w-5" />,
      color: "text-blue-600",
      bgColor: "bg-blue-50"
    },
    {
      title: "Total Tasks",
      value: "156",
      change: "+8%",
      trend: "up",
      icon: <CheckCircle className="h-5 w-5" />,
      color: "text-emerald-600",
      bgColor: "bg-emerald-50"
    },
    {
      title: "Overdue",
      value: "8",
      change: "-3%",
      trend: "down",
      icon: <AlertCircle className="h-5 w-5" />,
      color: "text-rose-600",
      bgColor: "bg-rose-50"
    },
    {
      title: "Team Members",
      value: "42",
      change: "+5%",
      trend: "up",
      icon: <Users className="h-5 w-5" />,
      color: "text-violet-600",
      bgColor: "bg-violet-50"
    }
  ];

  const projects = [
    {
      id: 1,
      name: "Website Redesign",
      progress: 75,
      status: "On Track",
      members: 5,
      dueDate: "May 15, 2024",
      color: "bg-blue-500"
    },
    {
      id: 2,
      name: "Mobile App Launch",
      progress: 45,
      status: "Delayed",
      members: 8,
      dueDate: "Jun 30, 2024",
      color: "bg-amber-500"
    },
    {
      id: 3,
      name: "Q2 Marketing Campaign",
      progress: 90,
      status: "Ahead",
      members: 6,
      dueDate: "Apr 30, 2024",
      color: "bg-emerald-500"
    },
    {
      id: 4,
      name: "Backend Migration",
      progress: 30,
      status: "On Track",
      members: 4,
      dueDate: "Jul 15, 2024",
      color: "bg-indigo-500"
    }
  ];

  const recentActivity = [
    {
      id: 1,
      user: "Alex Johnson",
      action: "completed task",
      target: "Design Homepage",
      time: "2 hours ago",
      avatar: "AJ"
    },
    {
      id: 2,
      user: "Sarah Miller",
      action: "commented on",
      target: "Bug Fix #123",
      time: "4 hours ago",
      avatar: "SM"
    },
    {
      id: 3,
      user: "Mike Chen",
      action: "created project",
      target: "Q2 Marketing",
      time: "Yesterday",
      avatar: "MC"
    },
    {
      id: 4,
      user: "You",
      action: "updated timeline",
      target: "Website Project",
      time: "2 days ago",
      avatar: "JD"
    }
  ];

  const upcomingTasks = [
    { id: 1, title: "Review Design Mockups", project: "Website Redesign", due: "Today" },
    { id: 2, title: "Client Meeting", project: "Mobile App", due: "Tomorrow" },
    { id: 3, title: "Submit Quarterly Report", project: "All Projects", due: "Apr 30" },
    { id: 4, title: "Team Retrospective", project: "Team", due: "May 5" }
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">Dashboard</h1>
            <p className="text-gray-600 mt-1">Welcome back, John. Here's your project overview.</p>
          </div>
          <button className="inline-flex items-center px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors font-medium">
            <Plus className="h-4 w-4 mr-2" />
            New Project
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-lg border border-gray-200 p-5">
            <div className="flex items-center justify-between mb-4">
              <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                <div className={stat.color}>
                  {stat.icon}
                </div>
              </div>
              <div className={`inline-flex items-center text-sm font-medium ${
                stat.trend === 'up' ? 'text-emerald-600' : 'text-rose-600'
              }`}>
                {stat.trend === 'up' ? (
                  <ArrowUpRight className="h-4 w-4 mr-1" />
                ) : (
                  <ArrowDownRight className="h-4 w-4 mr-1" />
                )}
                {stat.change}
              </div>
            </div>
            <h3 className="text-3xl font-semibold text-gray-900 mb-1">{stat.value}</h3>
            <p className="text-gray-600 font-medium">{stat.title}</p>
          </div>
        ))}
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Projects Section */}
        <div className="lg:col-span-2 space-y-6">
          {/* Projects Card */}
          <div className="bg-white rounded-lg border border-gray-200">
            <div className="p-6 border-b border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-semibold text-gray-900">Project Progress</h2>
                  <p className="text-gray-500 text-sm mt-1">Track your active projects</p>
                </div>
                <button className="text-sm text-gray-600 hover:text-gray-900 font-medium inline-flex items-center">
                  View all
                  <ChevronRight className="h-4 w-4 ml-1" />
                </button>
              </div>
            </div>
            <div className="p-6">
              <div className="space-y-6">
                {projects.map((project) => (
                  <div key={project.id} className="group">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center space-x-3">
                        <div className={`h-2 w-2 rounded-full ${project.color}`}></div>
                        <span className="font-medium text-gray-900">{project.name}</span>
                      </div>
                      <span className={`text-xs px-2 py-1 rounded ${
                        project.status === 'On Track' ? 'bg-emerald-50 text-emerald-700' :
                        project.status === 'Ahead' ? 'bg-blue-50 text-blue-700' :
                        'bg-amber-50 text-amber-700'
                      }`}>
                        {project.status}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm text-gray-600 mb-3">
                      <span>{project.members} members</span>
                      <span>Due {project.dueDate}</span>
                    </div>
                    <div className="relative h-1.5 bg-gray-100 rounded-full overflow-hidden">
                      <div 
                        className={`absolute top-0 left-0 h-full ${project.color} transition-all duration-500`}
                        style={{ width: `${project.progress}%` }}
                      />
                    </div>
                    <div className="flex justify-between text-xs text-gray-500 mt-2">
                      <span>Progress</span>
                      <span className="font-medium">{project.progress}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Activity Card */}
          <div className="bg-white rounded-lg border border-gray-200">
            <div className="p-6 border-b border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-semibold text-gray-900">Recent Activity</h2>
                  <p className="text-gray-500 text-sm mt-1">Latest updates from your team</p>
                </div>
                <button className="text-sm text-gray-600 hover:text-gray-900 font-medium inline-flex items-center">
                  See all
                  <ChevronRight className="h-4 w-4 ml-1" />
                </button>
              </div>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {recentActivity.map((activity) => (
                  <div key={activity.id} className="flex items-start space-x-3">
                    <div className="h-8 w-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 text-xs font-medium flex-shrink-0">
                      {activity.avatar}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-gray-900 text-sm">
                        <span className="font-medium">{activity.user}</span>{' '}
                        {activity.action}{' '}
                        <span className="font-medium text-gray-900">{activity.target}</span>
                      </p>
                      <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Upcoming Tasks Card */}
          <div className="bg-white rounded-lg border border-gray-200">
            <div className="p-6 border-b border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-semibold text-gray-900">Upcoming Tasks</h2>
                  <p className="text-gray-500 text-sm mt-1">Your pending assignments</p>
                </div>
                <button className="text-sm text-gray-600 hover:text-gray-900 font-medium">
                  + Add
                </button>
              </div>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {upcomingTasks.map((task) => (
                  <div key={task.id} className="p-4 border border-gray-200 rounded-lg hover:border-gray-300 transition-colors">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <p className="font-medium text-gray-900 text-sm">{task.title}</p>
                        <p className="text-gray-500 text-xs mt-1">{task.project}</p>
                      </div>
                      <button className="text-gray-400 hover:text-gray-600">
                        <MoreVertical className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center text-xs text-gray-500">
                        <Clock className="h-3 w-3 mr-1" />
                        Due {task.due}
                      </div>
                      <button className="text-xs text-gray-600 hover:text-gray-900 font-medium">
                        Mark done
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Performance Card */}
          <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-lg p-6 text-white">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold">Performance</h3>
              <BarChart3 className="h-5 w-5 text-gray-300" />
            </div>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Task Completion</span>
                  <span className="font-medium">84%</span>
                </div>
                <div className="h-1.5 bg-gray-700 rounded-full overflow-hidden">
                  <div className="h-full bg-white w-5/6" />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>On-time Delivery</span>
                  <span className="font-medium">92%</span>
                </div>
                <div className="h-1.5 bg-gray-700 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-400 w-11/12" />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Team Satisfaction</span>
                  <span className="font-medium">78%</span>
                </div>
                <div className="h-1.5 bg-gray-700 rounded-full overflow-hidden">
                  <div className="h-full bg-amber-400 w-4/5" />
                </div>
              </div>
            </div>
            <button className="w-full mt-6 py-2 bg-white/10 text-white font-medium rounded-lg hover:bg-white/20 transition-colors text-sm">
              View Detailed Report
            </button>
          </div>

          {/* Quick Actions Card */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
            <div className="grid grid-cols-2 gap-3">
              <button className="p-3 bg-gray-50 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors flex flex-col items-center">
                <FileText className="h-4 w-4 mb-2" />
                <span className="text-xs font-medium">New Task</span>
              </button>
              <button className="p-3 bg-gray-50 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors flex flex-col items-center">
                <MessageSquare className="h-4 w-4 mb-2" />
                <span className="text-xs font-medium">Message</span>
              </button>
              <button className="p-3 bg-gray-50 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors flex flex-col items-center">
                <Calendar className="h-4 w-4 mb-2" />
                <span className="text-xs font-medium">Schedule</span>
              </button>
              <button className="p-3 bg-gray-50 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors flex flex-col items-center">
                <BarChart3 className="h-4 w-4 mb-2" />
                <span className="text-xs font-medium">Reports</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;