import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { taskAPI, adminAPI } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import {
  LayoutDashboard,
  ListTodo,
  CheckCircle2,
  Clock,
  AlertCircle,
  TrendingUp,
  PlusCircle,
  Users,
  Activity,
  BarChart3,
  Target,
  Zap,
  Award,
} from 'lucide-react';
import toast from 'react-hot-toast';

const Dashboard = () => {
  const { user, isAdmin } = useAuth();
  
  const [userStats, setUserStats] = useState(null);
  const [recentTasks, setRecentTasks] = useState([]);
  
  const [adminStats, setAdminStats] = useState(null);
  
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isAdmin()) {
      fetchAdminDashboard();
    } else {
      fetchUserDashboard();
    }
  }, []);

  const fetchAdminDashboard = async () => {
    try {
      const response = await taskAPI.getStats();
      setAdminStats(response.data.data.stats);
    } catch (error) {
      toast.error('Failed to load admin dashboard');
    } finally {
      setLoading(false);
    }
  };

  const fetchUserDashboard = async () => {
    try {
      const [statsRes, tasksRes] = await Promise.all([
        taskAPI.getStats(),
        taskAPI.getTasks({ page: 1, limit: 6 }),
      ]);

      setUserStats(statsRes.data.data.stats);
      setRecentTasks(tasksRes.data.data.tasks);
    } catch (error) {
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <LoadingSpinner fullScreen={false} />;
  }

  return isAdmin() ? <AdminDashboard stats={adminStats} /> : <UserDashboard stats={userStats} recentTasks={recentTasks} user={user} />;
};
const AdminDashboard = ({ stats }) => {
  // Convert stats to display data
  const totalTasks = stats?.total || 0;
  const completedTasks = stats?.completed || 0;
  const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  const adminMetrics = [
    {
      title: 'Total Tasks',
      value: totalTasks,
      subtitle: 'System-wide',
      icon: ListTodo,
      color: 'bg-primary-50 border-primary-200',
      iconColor: 'text-primary-600',
      bgGradient: 'from-primary-500 to-primary-600',
    },
    {
      title: 'Completed',
      value: completedTasks,
      subtitle: `${completionRate}% completion`,
      icon: CheckCircle2,
      color: 'bg-green-50 border-green-200',
      iconColor: 'text-green-600',
      bgGradient: 'from-green-500 to-green-600',
    },
    {
      title: 'In Progress',
      value: stats?.inProgress || 0,
      subtitle: 'Currently active',
      icon: TrendingUp,
      color: 'bg-blue-50 border-blue-200',
      iconColor: 'text-blue-600',
      bgGradient: 'from-blue-500 to-blue-600',
    },
    {
      title: 'Pending',
      value: stats?.pending || 0,
      subtitle: 'Awaiting action',
      icon: Clock,
      color: 'bg-orange-50 border-orange-200',
      iconColor: 'text-orange-600',
      bgGradient: 'from-orange-500 to-orange-600',
    },
  ];

  return (
    <div className="space-y-8 animate-fadeIn">
      
      <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-3xl shadow-lg p-8 text-white">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center space-x-3 mb-2">
              <BarChart3 size={32} />
              <h1 className="text-4xl font-bold">System Dashboard</h1>
            </div>
            <p className="text-primary-100 text-lg">Monitor and manage all tasks across the platform</p>
          </div>
          <Activity size={80} className="opacity-10" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {adminMetrics.map((metric, index) => {
          const Icon = metric.icon;
          return (
            <div
              key={index}
              className={`border rounded-2xl p-6 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 ${metric.color}`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`p-3 rounded-xl bg-gradient-to-r ${metric.bgGradient}`}>
                  <Icon size={24} className="text-white" />
                </div>
              </div>
              <div className="space-y-1">
                <p className="text-gray-600 text-sm font-medium">{metric.title}</p>
                <p className={`text-4xl font-bold ${metric.iconColor}`}>{metric.value}</p>
                <p className="text-gray-500 text-xs mt-2">{metric.subtitle}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center space-x-2 mb-6">
            <Zap className="text-primary-600" size={24} />
            <h2 className="text-xl font-bold text-gray-800">Task Distribution</h2>
          </div>
          <div className="space-y-4">
            {[
              { label: 'Completed', value: `${(completionRate)}%`, color: 'bg-primary-500', width: `${completionRate}%` },
              { label: 'In Progress', value: `${Math.round((((stats?.inProgress || 0) / (stats?.total || 1)) * 100))}%`, color: 'bg-blue-500', width: `${Math.round((((stats?.inProgress || 0) / (stats?.total || 1)) * 100))}%` },
              { label: 'Pending', value: `${Math.round((((stats?.pending || 0) / (stats?.total || 1)) * 100))}%`, color: 'bg-orange-500', width: `${Math.round((((stats?.pending || 0) / (stats?.total || 1)) * 100))}%` },
            ].map((item, idx) => (
              <div key={idx}>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">{item.label}</span>
                  <span className="text-sm font-bold text-gray-900">{item.value}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                  <div className={`${item.color} h-full transition-all duration-500`} style={{ width: item.width }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-br from-primary-50 to-primary-100 border border-primary-200 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center space-x-2 mb-6">
            <Activity className="text-primary-700" size={24} />
            <h2 className="text-xl font-bold text-gray-800">System Status</h2>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-white rounded-lg border border-gray-200">
              <span className="text-gray-700 font-medium">System Health</span>
              <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-semibold">Optimal</span>
            </div>
            <div className="flex items-center justify-between p-4 bg-white rounded-lg border border-gray-200">
              <span className="text-gray-700 font-medium">Active Tasks</span>
              <span className="text-2xl font-bold text-blue-600">{(stats?.inProgress || 0)}</span>
            </div>
            <div className="flex items-center justify-between p-4 bg-white rounded-lg border border-gray-200">
              <span className="text-gray-700 font-medium">Completion Rate</span>
              <span className="text-2xl font-bold text-primary-600">{completionRate}%</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-primary-50 border border-primary-200 rounded-2xl p-6">
        <div className="flex items-center space-x-2 mb-4">
          <Users className="text-primary-600" size={24} />
          <h2 className="text-xl font-bold text-gray-800">Quick Actions</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link
            to="/admin/users"
            className="p-4 bg-white border border-primary-300 rounded-lg hover:shadow-lg hover:bg-primary-50 transition text-center"
          >
            <Users className="mx-auto text-primary-600 mb-2" size={24} />
            <p className="font-semibold text-gray-800">Manage Users</p>
            <p className="text-sm text-gray-600">Roles & Permissions</p>
          </Link>
          <Link
            to="/tasks"
            className="p-4 bg-white border border-primary-300 rounded-lg hover:shadow-lg hover:bg-primary-50 transition text-center"
          >
            <ListTodo className="mx-auto text-primary-600 mb-2" size={24} />
            <p className="font-semibold text-gray-800">View All Tasks</p>
            <p className="text-sm text-gray-600">Full task list</p>
          </Link>
          <Link
            to="/dashboard"
            className="p-4 bg-white border border-primary-300 rounded-lg hover:shadow-lg hover:bg-primary-50 transition text-center"
          >
            <BarChart3 className="mx-auto text-primary-600 mb-2" size={24} />
            <p className="font-semibold text-gray-800">Analytics</p>
            <p className="text-sm text-gray-600">Detailed reports</p>
          </Link>
        </div>
      </div>

    </div>
  );
};

/**
 * ============================================
 * USER DASHBOARD COMPONENT
 * ============================================
 * Friendly, task-focused dashboard for regular users
 */
const UserDashboard = ({ stats, recentTasks, user }) => {
  const getStatusBadge = (status) => {
    const badges = {
      pending: 'badge-pending',
      'in-progress': 'badge-in-progress',
      completed: 'badge-completed',
      cancelled: 'badge-cancelled',
    };
    return badges[status] || 'badge-pending';
  };

  const getPriorityColor = (priority) => {
    const colors = {
      low: 'priority-low',
      medium: 'priority-medium',
      high: 'priority-high',
      urgent: 'priority-urgent',
    };
    return colors[priority] || 'priority-medium';
  };

  // Calculate productivity metrics
  const completionRate = stats?.total > 0 ? Math.round((stats?.completed / stats?.total) * 100) : 0;
  const tasksThisWeek = stats?.total || 0;
  const onTrack = stats?.completed > 0 ? true : false;

  const userMetrics = [
    {
      title: 'Tasks Today',
      value: stats?.total || 0,
      icon: Target,
      colorClass: 'from-primary-500 to-primary-600',
      textColor: 'text-primary-600',
    },
    {
      title: 'Completed',
      value: stats?.completed || 0,
      icon: CheckCircle2,
      colorClass: 'from-green-500 to-green-600',
      textColor: 'text-green-600',
    },
    {
      title: 'In Progress',
      value: stats?.inProgress || 0,
      icon: Zap,
      colorClass: 'from-blue-500 to-blue-600',
      textColor: 'text-blue-600',
    },
    {
      title: 'Pending',
      value: stats?.pending || 0,
      icon: Clock,
      colorClass: 'from-amber-500 to-amber-600',
      textColor: 'text-amber-600',
    },
  ];

  return (
    <div className="space-y-8 animate-fadeIn">
      

      <div className="bg-gradient-to-r from-primary-600 via-primary-500 to-primary-700 rounded-3xl shadow-xl p-8 text-white relative overflow-hidden">
        <div className="absolute -right-20 -top-20 w-40 h-40 bg-white opacity-5 rounded-full"></div>
        <div className="relative z-10">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-primary-100 text-sm font-semibold mb-1">WELCOME BACK</p>
              <h1 className="text-4xl font-bold mb-2">Hi, {user?.name}! 👋</h1>
              <p className="text-primary-100 text-lg">
                {onTrack ? "You're making great progress! Keep it up." : "Let's get those tasks done today."}
              </p>
            </div>
            <Award size={80} className="opacity-15" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {userMetrics.map((metric, index) => {
          const Icon = metric.icon;
          return (
            <div
              key={index}
              className="bg-white border border-gray-200 rounded-2xl p-6 shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-xl bg-gradient-to-r ${metric.colorClass}`}>
                  <Icon size={24} className="text-white" />
                </div>
                <span className={`text-3xl font-bold ${metric.textColor}`}>
                  {metric.value}
                </span>
              </div>
              <p className="text-gray-700 font-semibold text-sm">{metric.title}</p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        <div className="lg:col-span-1 bg-gradient-to-br from-primary-50 to-primary-100 border border-primary-200 rounded-2xl p-6 shadow-md">
          <div className="flex items-center space-x-2 mb-6">
            <Award className="text-primary-600" size={24} />
            <h2 className="text-lg font-bold text-gray-800">Progress</h2>
          </div>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">Completion Rate</span>
                <span className="text-lg font-bold text-primary-600">{completionRate}%</span>
              </div>
              <div className="w-full bg-primary-200 rounded-full h-4 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-primary-500 to-primary-600 h-full transition-all duration-500"
                  style={{ width: `${completionRate}%` }}
                ></div>
              </div>
            </div>
            <div className="p-3 bg-white rounded-lg border border-primary-200">
              <p className="text-xs text-gray-600 mb-1">Tasks This Week</p>
              <p className="text-2xl font-bold text-gray-800">{tasksThisWeek}</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 bg-white border border-gray-200 rounded-2xl p-6 shadow-md">
          <div className="flex items-center space-x-2 mb-6">
            <BarChart3 className="text-primary-600" size={24} />
            <h2 className="text-lg font-bold text-gray-800">Task Overview</h2>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-primary-50 border border-primary-200 rounded-lg p-4">
              <p className="text-sm text-gray-600 mb-2">High Priority</p>
              <p className="text-3xl font-bold text-primary-600">
                {recentTasks.filter(t => t.priority === 'high' || t.priority === 'urgent').length}
              </p>
            </div>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-sm text-gray-600 mb-2">Due Soon</p>
              <p className="text-3xl font-bold text-blue-600">
                {recentTasks.filter(t => t.status === 'pending').length}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-2xl shadow-md">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-2">
            <ListTodo className="text-primary-600" size={24} />
            <h2 className="text-2xl font-bold text-gray-800">Your Tasks</h2>
          </div>
          <Link to="/tasks/create" className="btn-primary text-sm py-2 px-4">
            <PlusCircle size={18} className="inline mr-2" />
            New Task
          </Link>
        </div>

        <div className="p-6">
          {recentTasks.length === 0 ? (
            <div className="text-center py-12">
              <AlertCircle size={48} className="mx-auto text-primary-300 mb-4" />
              <p className="text-gray-600 mb-4 text-lg">No tasks yet</p>
              <Link to="/tasks/create" className="btn-primary">
                Create Your First Task
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {recentTasks.map((task) => (
                <Link
                  key={task._id}
                  to={`/tasks/${task._id}`}
                  className="block p-5 bg-gradient-to-r from-gray-50 to-white border border-gray-200 rounded-xl hover:shadow-lg hover:border-primary-300 transition-all duration-300 group"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-bold text-gray-800 mb-2 text-lg group-hover:text-primary-600 transition">
                        {task.title}
                      </h3>
                      <p className="text-gray-600 text-sm line-clamp-2 mb-3">
                        {task.description}
                      </p>
                      <div className="flex items-center space-x-3">
                        <span className={`badge ${getStatusBadge(task.status)}`}>
                          {task.status}
                        </span>
                        <span className={`text-sm font-semibold ${getPriorityColor(task.priority)}`}>
                          {task.priority}
                        </span>
                      </div>
                    </div>
                    <div className="text-right ml-4">
                      <p className="text-xs text-gray-500">
                        {new Date(task.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>

        {recentTasks.length > 0 && (
          <div className="p-6 border-t border-gray-200 text-center">
            <Link
              to="/tasks"
              className="text-primary-600 font-semibold hover:text-primary-700 text-lg"
            >
              View All Tasks →
            </Link>
          </div>
        )}
      </div>

    </div>
  );
};

export default Dashboard;