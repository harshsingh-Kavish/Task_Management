/**
 * Login Page Component
 * 
 * Allows users to sign in to their account with email and password.
 * Features:
 * - Clean, modern login form
 * - Demo credentials for testing
 * - Error handling and validation
 * - Loading state during authentication
 */

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogIn, Mail, Lock, AlertCircle } from 'lucide-react';

const Login = () => {
  // Navigation hook to redirect after login
  const navigate = useNavigate();
  
  // Get login function from auth context
  const { login } = useAuth();
  
  // Form data state
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  
  // Loading state while submitting
  const [loading, setLoading] = useState(false);
  
  // Error message state
  const [error, setError] = useState('');

  /**
   * Handle form input changes
   * Updates form data state as user types
   */
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError(''); // Clear error when user starts typing
  };

  /**
   * Handle login form submission
   */
  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevent page reload
    setError(''); // Clear previous errors
    setLoading(true); // Show loading state

    try {
      // Call login function from auth context
      await login(formData);
      // Redirect to dashboard on success
      navigate('/dashboard');
    } catch (err) {
      // Display error message
      setError(err.response?.data?.message || 'Login failed');
    } finally {
      // Stop loading state
      setLoading(false);
    }
  };

  /**
   * Fill form with demo credentials
   * Useful for testing the application
   */
  const useDummyCredentials = (role) => {
    if (role === 'admin') {
      setFormData({
        email: 'admin@taskmanagement.com',
        password: 'Admin@123',
      });
    } else {
      setFormData({
        email: 'john@example.com',
        password: 'User@123',
      });
    }
    setError('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Page Header */}
        <div className="text-center mb-8">
          <div className="inline-block bg-primary-600 p-3 rounded-xl mb-4">
            <LogIn size={40} className="text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome Back</h1>
          <p className="text-gray-600">Sign in to manage your tasks</p>
        </div>

        {/* Login Form Card */}
        <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-8">
          
          {/* Error Message Alert */}
          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start space-x-3">
              <AlertCircle className="text-red-600 flex-shrink-0 mt-0.5" size={20} />
              <p className="text-red-700 text-sm font-medium">{error}</p>
            </div>
          )}

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            
            {/* Email Input */}
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-primary-500" size={18} />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="input-field pl-11"
                  placeholder="your@email.com"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-primary-500" size={18} />
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="input-field pl-11"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <span className="flex items-center justify-center">
                  <div className="spinner w-4 h-4 border-2 mr-2"></div>
                  Signing in...
                </span>
              ) : (
                'Sign In'
              )}
            </button>
          </form>

          {/* Register Link */}
          <div className="mt-6 text-center border-t border-gray-200 pt-6">
            <p className="text-gray-600 text-sm">
              Don't have an account?{' '}
              <Link to="/register" className="text-primary-600 font-semibold hover:text-primary-700 transition-colors">
                Create one here
              </Link>
            </p>
          </div>

          {/* Demo Credentials */}
          <div className="mt-6 space-y-3 p-4 bg-primary-50 border border-primary-200 rounded-lg">
            <p className="text-primary-700 font-semibold text-sm">Demo Credentials:</p>
            
            <button
              type="button"
              onClick={() => useDummyCredentials('admin')}
              className="w-full p-3 bg-white border border-primary-300 rounded-lg hover:bg-primary-50 transition-colors text-left text-sm"
            >
              <p className="text-primary-700 font-medium">Admin: admin@taskmanagement.com</p>
              <p className="text-gray-600 text-xs">Password: Admin@123</p>
            </button>

            <button
              type="button"
              onClick={() => useDummyCredentials('user')}
              className="w-full p-3 bg-white border border-primary-300 rounded-lg hover:bg-primary-50 transition-colors text-left text-sm"
            >
              <p className="text-primary-700 font-medium">User: john@example.com</p>
              <p className="text-gray-600 text-xs">Password: User@123</p>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
