import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Icon } from '@iconify/react';
import Button from '../ui/Button';
import { useAuth } from '../../context/AuthContext';

export default function Nav_Modern() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isAdminMenuOpen, setIsAdminMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { user, isLoggedIn, logout, isAdmin } = useAuth();

  // Handle scroll event
  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle logout
  const handleLogout = () => {
    logout();
    setIsMobileMenuOpen(false);
    setIsAdminMenuOpen(false);
    navigate('/');
  };

  // General navigation links (for all users)
  const generalLinks = [
    { label: 'Home', path: '/' },
    { label: 'About Us', path: '/about' },
    { label: 'Contact', path: '/contact' },
  ];

  // User-specific links
  const userLinks = [
    { label: 'Fill Emergency Form', path: '/fillform' },
    { label: 'Chat Us', path: '/chatus' },
  ];

  // Admin-specific panel links
  const adminLinks = [
    { label: 'Dashboard', path: '/admin', icon: 'mdi:view-dashboard' },
    { label: 'All Drivers', path: '/allDrivers', icon: 'mdi:car-multiple' },
    { label: 'Create Driver', path: '/createDriver', icon: 'mdi:plus-circle' },
    { label: 'Check Driver', path: '/AvailableDriver', icon: 'mdi:check-circle' },
    { label: 'Send Email', path: '/sendDriverEmail', icon: 'mdi:email-send' },
    { label: 'Update Driver', path: '/updataDriver/:id', icon: 'mdi:pencil' },
    { label: 'View Details', path: '/ViewDetials', icon: 'mdi:information' },
    { label: 'Users', path: '/admin/users', icon: 'mdi:account-multiple' },
    { label: 'Settings', path: '/admin/settings', icon: 'mdi:cog' },
  ];

  // Determine which links to show
  const getNavLinks = () => {
    if (!isLoggedIn) {
      return generalLinks;
    }

    if (isAdmin()) {
      return []; // Admin doesn't see general links in the main navbar
    }

    // Regular user sees general + user-specific links
    return [...generalLinks, ...userLinks];
  };

  const navLinks = getNavLinks();

  return (
    <>
      {/* Navbar */}
      <nav 
        className={`fixed w-full z-50 transition-all duration-300 z-50  ${
          isScrolled
            ? 'bg-white shadow-lg backdrop-blur bg-opacity-95'
            : 'bg-white bg-opacity-90'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Link
              to="/"
              className="flex items-center gap-3 group transition-transform hover:scale-105"
            >
              <div className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-br from-primary-600 to-secondary-600 rounded-lg flex items-center justify-center shadow-lg">
                <Icon
                  icon="mdi:ambulance"
                  className="text-white text-xl md:text-2xl"
                />
              </div>
              <div className="hidden sm:flex flex-col">
                <span className="font-bold text-dark-900 text-lg group-hover:text-primary-600 transition-colors">
                  eCare
                </span>
                <span className="text-xs text-secondary-600 font-medium">
                  Emergency Response
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              {/* General Navigation Links */}
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="relative text-dark-700 font-medium transition-colors hover:text-primary-600 group"
                >
                  {link.label}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-primary-600 to-secondary-600 transition-all duration-300 group-hover:w-full"></span>
                </Link>
              ))}

              {/* Admin Link (for all logged-in users to see admin panel if authorized) */}
              {isLoggedIn && isAdmin() && (
                <div className="relative">
                  <button
                    onClick={() => setIsAdminMenuOpen(!isAdminMenuOpen)}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-primary-600 to-secondary-600 text-white font-medium hover:shadow-lg transition-all"
                  >
                    <Icon icon="mdi:shield-admin" className="text-lg" />
                    Admin Panel
                    <Icon
                      icon={isAdminMenuOpen ? 'mdi:chevron-up' : 'mdi:chevron-down'}
                      className="text-lg"
                    />
                  </button>

                  {/* Admin Dropdown Menu */}
                  {isAdminMenuOpen && (
                    <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-2xl z-50 border border-gray-100">
                      <div className="p-2">
                        {adminLinks.map((link) => (
                          <Link
                            key={link.path}
                            to={link.path}
                            onClick={() => {
                              setIsAdminMenuOpen(false);
                            }}
                            className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-gray-700 hover:bg-primary-50 hover:text-primary-600 transition-all group"
                          >
                            <Icon icon={link.icon} className="text-lg group-hover:scale-110 transition-transform" />
                            <span className="font-medium">{link.label}</span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Right Section - Auth Buttons */}
            <div className="flex items-center gap-4">
              {isLoggedIn ? (
                <div className="hidden md:flex items-center gap-4">
                  {/* User Profile Badge */}
                  <div className="px-4 py-2 bg-primary-50 rounded-lg border border-primary-200 flex items-center gap-2">
                    <Icon icon="mdi:account-circle" className="text-lg text-primary-600" />
                    <span className="text-sm font-medium text-primary-700">
                      {user?.name || 'User'}
                    </span>
                    {isAdmin() && (
                      <span className="ml-2 px-2 py-1 bg-primary-600 text-white text-xs font-bold rounded">
                        ADMIN
                      </span>
                    )}
                  </div>

                  {/* Logout Button */}
                  <button
                    onClick={handleLogout}
                    className="px-4 py-2 rounded-lg border border-red-300 text-red-600 font-medium hover:bg-red-50 transition-colors flex items-center gap-2"
                  >
                    <Icon icon="mdi:logout" className="text-lg" />
                    Logout
                  </button>
                </div>
              ) : (
                <div className="hidden md:flex items-center gap-3">
                  <Link to="/login">
                    <Button variant="ghost" size="md">
                      Login
                    </Button>
                  </Link>
                  <Link to="/signup">
                    <Button variant="primary" size="md">
                      Sign Up
                    </Button>
                  </Link>
                </div>
              )}

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden p-2 rounded-lg hover:bg-dark-100 transition-colors"
              >
                <Icon
                  icon={isMobileMenuOpen ? 'mdi:close' : 'mdi:menu'}
                  className="text-2xl text-dark-900"
                />
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMobileMenuOpen && (
            <div className="md:hidden border-t border-dark-200 bg-white animate-slideInDown">
              <div className="px-4 py-4 space-y-2">
                {/* General Links */}
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className="block px-4 py-3 rounded-lg text-dark-700 hover:bg-primary-50 hover:text-primary-600 transition-colors font-medium"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}

                {/* Admin Panel Section - Only for Admin */}
                {isLoggedIn && isAdmin() && (
                  <div className="border-t border-dark-200 mt-4 pt-4">
                    <p className="px-4 text-sm font-bold text-dark-900 mb-3 flex items-center gap-2">
                      <Icon icon="mdi:shield-admin" className="text-lg" />
                      Admin Panel
                    </p>
                    <div className="space-y-1">
                      {adminLinks.map((link) => (
                        <Link
                          key={link.path}
                          to={link.path}
                          className="flex items-center gap-2 px-4 py-3 rounded-lg text-dark-700 hover:bg-secondary-50 hover:text-secondary-600 transition-colors font-medium"
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                          <Icon icon={link.icon} className="text-lg" />
                          {link.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}

                {/* Auth Section */}
                <div className="border-t border-dark-200 mt-4 pt-4 space-y-2">
                  {isLoggedIn ? (
                    <>
                      <div className="px-4 py-3 bg-primary-50 rounded-lg border border-primary-200">
                        <p className="text-sm font-medium text-primary-700">
                          {user?.name || 'User'}
                        </p>
                        {isAdmin() && (
                          <p className="text-xs text-primary-600 mt-1">
                            Role: <span className="font-bold">Admin</span>
                          </p>
                        )}
                      </div>
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-red-300 text-red-600 font-medium hover:bg-red-50 transition-colors"
                      >
                        <Icon icon="mdi:logout" className="text-lg" />
                        Logout
                      </button>
                    </>
                  ) : (
                    <>
                      <Link to="/login" className="block">
                        <Button variant="outline" size="block">
                          Login
                        </Button>
                      </Link>
                      <Link to="/signup" className="block">
                        <Button variant="primary" size="block">
                          Sign Up
                        </Button>
                      </Link>
                    </>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Spacer to prevent content overlap */}
      <div className="h-16 md:h-20"></div>
    </>
  );
}
