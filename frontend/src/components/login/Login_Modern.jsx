import React from 'react';
import { useForm } from 'react-hook-form';
import axios from 'axios';
import { Icon } from '@iconify/react';
import { Link, useNavigate } from 'react-router-dom';
import Button from '../ui/Button';
import Input from '../ui/Input';
import Alert from '../ui/Alert';

export default function Login_Modern() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm({
    mode: 'onBlur',
  });

  const [apiError, setApiError] = React.useState('');
  const [showPassword, setShowPassword] = React.useState(false);
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    setApiError('');
    try {
      const response = await axios.post('http://localhost:5000/login', data, {
        withCredentials: true,
      });
      if (response.status === 200) {
        const { token } = response.data;
        const { name, role, _id } = response.data.user;
        localStorage.setItem('token', token);
        localStorage.setItem('userName', name);
        localStorage.setItem('userRole', role);
        localStorage.setItem('_id', _id);
        reset();
        navigate(role === 'admin' ? '/admin' : '/');
        window.location.reload();
      }
    } catch (error) {
      setApiError(error.response?.data?.message || 'Login failed. Please check your credentials.');
    }
  };

  const handleGoogleLogin = () => {
    window.location.href = 'http://localhost:5000/auth/google';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-dark-900 via-primary-900 to-secondary-900 flex items-center justify-center py-12 px-4">
      {/* Background Decorations */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>

      {/* Form Container */}
      <div className="relative w-full max-w-md animate-slideInUp">
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden backdrop-blur-md">
          {/* Header */}
          <div className="bg-gradient-to-r from-primary-600 to-secondary-600 px-8 py-12 text-center">
            <div className="w-16 h-16 bg-white rounded-lg flex items-center justify-center mx-auto mb-4 shadow-lg">
              <Icon icon="mdi:ambulance" className="text-4xl text-primary-600" />
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">Welcome Back</h1>
            <p className="text-primary-100">Sign in to your eCare account</p>
          </div>

          {/* Content */}
          <div className="px-8 py-10">
            {/* Error Alert */}
            {apiError && (
              <Alert
                type="error"
                title="Login Failed"
                message={apiError}
                className="mb-6"
                dismissible={true}
              />
            )}

            {/* Form */}
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Email */}
              <Input
                label="Email Address"
                type="email"
                placeholder="name@example.com"
                id="email"
                required
                {...register('email', {
                  required: 'Email is required',
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: 'Invalid email address',
                  },
                })}
                error={errors.email?.message}
              />

              {/* Password */}
              <div className="relative">
                <Input
                  label="Password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  id="password"
                  required
                  {...register('password', {
                    required: 'Password is required',
                    minLength: {
                      value: 6,
                      message: 'Password must be at least 6 characters',
                    },
                  })}
                  error={errors.password?.message}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute top-10 right-4 text-dark-500 hover:text-dark-700 transition-colors"
                >
                  <Icon
                    icon={showPassword ? 'mdi:eye-off' : 'mdi:eye'}
                    className="text-xl"
                  />
                </button>
              </div>

              {/* Remember & Forgot */}
              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 cursor-pointer group">
                  <input
                    type="checkbox"
                    className="w-4 h-4 rounded border-dark-300 text-primary-600 focus:ring-2 focus:ring-primary-500"
                  />
                  <span className="text-dark-600 group-hover:text-dark-900 transition-colors">
                    Remember me
                  </span>
                </label>
                <a
                  href="/forgot-password"
                  className="text-primary-600 hover:text-primary-700 font-medium transition-colors"
                >
                  Forgot password?
                </a>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                variant="primary"
                size="block"
                isLoading={isSubmitting}
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Signing in...' : 'Sign In'}
              </Button>
            </form>

            {/* Divider */}
            <div className="relative my-8">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-dark-200"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-3 bg-white text-dark-600 font-medium">or continue with</span>
              </div>
            </div>

            {/* Google Login */}
            <Button
              type="button"
              variant="outline"
              size="block"
              onClick={handleGoogleLogin}
              className="flex items-center justify-center gap-2"
            >
              <Icon icon="flat-color-icons:google" className="text-lg" />
              Google
            </Button>

            {/* Sign Up Link */}
            <p className="text-center text-dark-600 mt-8">
              Don't have an account?{' '}
              <Link
                to="/signup"
                className="text-primary-600 font-semibold hover:text-primary-700 transition-colors"
              >
                Sign up
              </Link>
            </p>
          </div>
        </div>

        {/* Security Badge */}
        <div className="text-center mt-8 flex items-center justify-center gap-2 text-dark-300">
          <Icon icon="mdi:shield-check" className="text-lg text-success" />
          <span className="text-sm">Secure login - Your data is protected</span>
        </div>
      </div>
    </div>
  );
}
