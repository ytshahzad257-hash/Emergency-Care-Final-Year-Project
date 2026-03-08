import React from 'react';
import { useForm } from 'react-hook-form';
import axios from 'axios';
import { Icon } from '@iconify/react';
import { Link, useNavigate } from 'react-router-dom';
import Button from '../ui/Button';
import Input from '../ui/Input';
import Alert from '../ui/Alert';

export default function Signup_Modern() {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
    reset,
  } = useForm({
    mode: 'onBlur',
  });

  const [apiError, setApiError] = React.useState('');
  const [showPassword, setShowPassword] = React.useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = React.useState(false);
  const password = watch('password');
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    setApiError('');
    const { confirmPassword, ...submitData } = data;

    if (data.password !== confirmPassword) {
      setApiError('Passwords do not match');
      return;
    }

    try {
      const response = await axios.post('http://localhost:5000/register', submitData, {
        withCredentials: true,
      });
      if (response.status === 201) {
        reset();
        navigate('/login');
      }
    } catch (error) {
      setApiError(error.response?.data?.message || 'Sign up failed. Please try again.');
    }
  };

  const handleGoogleSignup = () => {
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
          <div className="bg-gradient-to-r from-secondary-600 to-primary-600 px-8 py-12 text-center">
            <div className="w-16 h-16 bg-white rounded-lg flex items-center justify-center mx-auto mb-4 shadow-lg">
              <Icon icon="mdi:heart-pulse" className="text-4xl text-secondary-600" />
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">Get Started Today</h1>
            <p className="text-secondary-100">Create your eCare account in minutes</p>
          </div>

          {/* Content */}
          <div className="px-8 py-10">
            {/* Error Alert */}
            {apiError && (
              <Alert
                type="error"
                title="Sign-up Failed"
                message={apiError}
                className="mb-6"
                dismissible={true}
              />
            )}

            {/* Form */}
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              {/* Name */}
              <Input
                label="Full Name"
                type="text"
                placeholder="John Doe"
                id="name"
                required
                {...register('name', {
                  required: 'Full name is required',
                  minLength: {
                    value: 2,
                    message: 'Name must be at least 2 characters',
                  },
                })}
                error={errors.name?.message}
              />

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

              {/* Phone */}
              <Input
                label="Phone Number"
                type="tel"
                placeholder="+1 (555) 123-4567"
                id="phone"
                required
                {...register('phone', {
                  required: 'Phone number is required',
                  pattern: {
                    value: /^[+]?[(]?[0-9]{1,4}[)]?[-\s.]?[(]?[0-9]{1,4}[)]?[-\s.]?[0-9]{1,9}$/,
                    message: 'Invalid phone number',
                  },
                })}
                error={errors.phone?.message}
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
                      value: 8,
                      message: 'Password must be at least 8 characters',
                    },
                    pattern: {
                      value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
                      message: 'Password must contain uppercase, lowercase, and number',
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

              {/* Confirm Password */}
              <div className="relative">
                <Input
                  label="Confirm Password"
                  type={showConfirmPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  id="confirmPassword"
                  required
                  {...register('confirmPassword', {
                    required: 'Please confirm your password',
                    validate: (value) =>
                      value === password || 'Passwords do not match',
                  })}
                  error={errors.confirmPassword?.message}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute top-10 right-4 text-dark-500 hover:text-dark-700 transition-colors"
                >
                  <Icon
                    icon={showConfirmPassword ? 'mdi:eye-off' : 'mdi:eye'}
                    className="text-xl"
                  />
                </button>
              </div>

              {/* Terms */}
              <label className="flex items-start gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  {...register('terms', {
                    required: 'You must accept the terms and conditions',
                  })}
                  className="w-5 h-5 rounded border-dark-300 text-secondary-600 focus:ring-2 focus:ring-secondary-500 mt-1 flex-shrink-0"
                />
                <span className="text-sm text-dark-600">
                  I agree to the{' '}
                  <a href="/terms" className="text-secondary-600 hover:text-secondary-700 font-medium">
                    Terms of Service
                  </a>{' '}
                  and{' '}
                  <a href="/privacy" className="text-secondary-600 hover:text-secondary-700 font-medium">
                    Privacy Policy
                  </a>
                </span>
              </label>
              {errors.terms && (
                <p className="text-danger text-sm flex items-center gap-1">
                  <span>⚠️</span> {errors.terms.message}
                </p>
              )}

              {/* Submit Button */}
              <Button
                type="submit"
                variant="primary"
                size="block"
                isLoading={isSubmitting}
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Creating Account...' : 'Create Account'}
              </Button>
            </form>

            {/* Divider */}
            <div className="relative my-8">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-dark-200"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-3 bg-white text-dark-600 font-medium">or sign up with</span>
              </div>
            </div>

            {/* Google Signup */}
            <Button
              type="button"
              variant="outline"
              size="block"
              onClick={handleGoogleSignup}
              className="flex items-center justify-center gap-2"
            >
              <Icon icon="flat-color-icons:google" className="text-lg" />
              Google
            </Button>

            {/* Login Link */}
            <p className="text-center text-dark-600 mt-8">
              Already have an account?{' '}
              <Link
                to="/login"
                className="text-secondary-600 font-semibold hover:text-secondary-700 transition-colors"
              >
                Sign in
              </Link>
            </p>
          </div>
        </div>

        {/* Security Badge */}
        <div className="text-center mt-8 flex items-center justify-center gap-2 text-dark-300">
          <Icon icon="mdi:shield-check" className="text-lg text-success" />
          <span className="text-sm">Secure sign-up - Your data is protected</span>
        </div>
      </div>
    </div>
  );
}
