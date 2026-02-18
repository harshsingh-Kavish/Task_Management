import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { taskAPI } from '../services/api';
import { PlusCircle, AlertCircle, FileText, Flag, Clock, Calendar } from 'lucide-react';
import toast from 'react-hot-toast';

const CreateTask = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'medium',
    status: 'pending',
    dueDate: '',
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState([]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors([]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors([]);
    setLoading(true);

    try {
      await taskAPI.createTask(formData);
      toast.success('Task created successfully!');
      navigate('/tasks');
    } catch (error) {
      const errorMessages = error.response?.data?.errors || [error.response?.data?.message || 'Failed to create task'];
      setErrors(Array.isArray(errorMessages) ? errorMessages : [errorMessages]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto animate-fadeIn">
      <div className="mb-8">
        <div className="flex items-center space-x-3 mb-2">
          <div className="p-2 bg-primary-100 rounded-lg">
            <PlusCircle className="text-primary-600" size={28} />
          </div>
          <h1 className="text-3xl font-bold text-gray-800">Create New Task</h1>
        </div>
        <p className="text-gray-600">Add a new task to your workflow</p>
      </div>

      <div className="card">
        {errors.length > 0 && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
            <div className="flex items-start space-x-3">
              <AlertCircle className="text-red-600 flex-shrink-0 mt-0.5" size={20} />
              <div>
                <p className="text-red-700 font-medium text-sm mb-2">Please fix the following errors:</p>
                <ul className="list-disc list-inside space-y-1">
                  {errors.map((error, index) => (
                    <li key={index} className="text-red-600 text-sm">{error}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Basic Information Section */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Basic Information</h3>
            
            {/* Title */}
            <div>
              <label className="flex items-center text-gray-700 font-medium mb-2">
                <FileText size={18} className="mr-2 text-primary-600" />
                Task Title <span className="text-red-500 ml-1">*</span>
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className="input-field"
                placeholder="e.g., Design new landing page"
                required
                minLength={3}
                maxLength={100}
              />
            </div>

            {/* Description */}
            <div>
              <label className="flex items-center text-gray-700 font-medium mb-2">
                <FileText size={18} className="mr-2 text-primary-600" />
                Description <span className="text-red-500 ml-1">*</span>
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                className="input-field min-h-[120px] resize-none"
                placeholder="Provide detailed information about this task..."
                required
                minLength={10}
                maxLength={1000}
              />
              <p className="text-xs text-gray-500 mt-1">{formData.description.length}/1000 characters</p>
            </div>
          </div>

          {/* Task Details Section */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Task Details</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Priority */}
              <div>
                <label className="flex items-center text-gray-700 font-medium mb-2">
                  <Flag size={18} className="mr-2 text-primary-600" />
                  Priority
                </label>
                <select
                  name="priority"
                  value={formData.priority}
                  onChange={handleChange}
                  className="input-field"
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                  <option value="urgent">Urgent</option>
                </select>
              </div>

              {/* Status */}
              <div>
                <label className="flex items-center text-gray-700 font-medium mb-2">
                  <Clock size={18} className="mr-2 text-primary-600" />
                  Status
                </label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className="input-field"
                >
                  <option value="pending">Pending</option>
                  <option value="in-progress">In Progress</option>
                  <option value="completed">Completed</option>
                </select>
              </div>

              {/* Due Date */}
              <div>
                <label className="flex items-center text-gray-700 font-medium mb-2">
                  <Calendar size={18} className="mr-2 text-primary-600" />
                  Due Date
                </label>
                <input
                  type="date"
                  name="dueDate"
                  value={formData.dueDate}
                  onChange={handleChange}
                  className="input-field"
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center space-x-3 pt-6 border-t border-gray-200">
            <button
              type="submit"
              disabled={loading}
              className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
            >
              {loading ? (
                <span className="flex items-center">
                  <div className="spinner w-4 h-4 border-2 mr-2"></div>
                  Creating...
                </span>
              ) : (
                <>
                  <PlusCircle size={20} className="mr-2" />
                  Create Task
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => navigate('/tasks')}
              className="btn-secondary flex items-center justify-center"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateTask;
