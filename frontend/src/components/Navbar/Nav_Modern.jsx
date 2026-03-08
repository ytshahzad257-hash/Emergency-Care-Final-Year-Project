import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Icon } from '@iconify/react';
import Button from '../ui/Button';

export default function Nav() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [userData, setUserData] = useState({
    username: '',
    role: '',
  });
  const [isScrolled, setIsScrolled] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const userMenuTimeoutRef = useRef(null);
  const navigate = useNavigate();

  const getCookie = (name) => {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop().split(';').shift();
  };

  useEffect(() => {
    const userCookie = getCookie('user');

    if (userCookie) {
      try {
        const decodedUserCookie = decodeURIComponent(userCookie);
        const user = JSON.parse(decodedUserCookie);
        setUserData({
          username: user.name,
          role: user.role,
        });
      } catch (error) {
        console.error('Error parsing user cookie:', error);
      }
    } else {
      const token = localStorage.getItem('token') || getCookie('token');

      if (token) {
        try {
          setUserData({
            username: localStorage.getItem('userName'),
            role: localStorage.getItem('userRole'),
          });
        } catch (error) {
          console.error('Error decoding token:', error);
        }
      } else {
        const storedName = localStorage.getItem('userName');
        const storedRole = localStorage.getItem('userRole');

        if (storedName && storedRole) {
          setUserData({
            username: storedName,
            role: storedRole,
          });
        }
      }
    }

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userName');
    localStorage.removeItem('userRole');
    localStorage.removeItem('_id');

    document.cookie.split(';').forEach((cookie) => {
      const [name] = cookie.split('=');
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/`;
    });

    setUserData({ username: '', role: '' });
    navigate('/');
    window.location.reload();
  };

  const isAdmin = userData.role === 'admin';
  const isLoggedIn = !!userData.username;

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    // { label: 'Services', path: '/#services' },
    { label: 'Contact', path: '/contact' },
    { label: 'Driver', path: '/driver' },
    
  ];

  const adminLinks = [
    { label: 'Dashboard', path: '/admin', icon: 'mdi:view-dashboard' },
    { label: 'Requests', path: '/admin/requests', icon: 'mdi:list-box' },
    { label: 'Drivers', path: '/allDrivers', icon: 'mdi:car' },
    { label: 'Create Driver', path: '/createDriver', icon: 'mdi:plus-circle' },
    { label: 'Users', path: '/admin/users', icon: 'mdi:account-multiple' },
    { label: 'Settings', path: '/admin/settings', icon: 'mdi:cog' },
  ];

  return (
    <>
      {/* Navbar */}
      <nav
        className={`fixed w-full z-50 transition-all duration-300 ${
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
            </div>

            {/* Right Section */}
            <div className="flex items-center gap-4">
              {isLoggedIn ? (
                <div 
                  className="hidden md:flex items-center gap-4 relative"
                  onMouseEnter={() => {
                    if (userMenuTimeoutRef.current) {
                      clearTimeout(userMenuTimeoutRef.current);
                    }
                    setIsUserMenuOpen(true);
                  }}
                  onMouseLeave={() => {
                    userMenuTimeoutRef.current = setTimeout(() => {
                      setIsUserMenuOpen(false);
                    }, 500);
                  }}
                >
                  <div
                    className="px-4 py-2 bg-primary-50 rounded-lg border border-primary-200 cursor-pointer flex items-center gap-2 transition-all hover:shadow-md"
                  >
                    <Icon icon="mdi:account-circle" className="text-lg text-primary-600" />
                    <p className="text-sm font-medium text-primary-700">
                      {userData.username}
                    </p>
                    <Icon icon="mdi:chevron-down" className="text-sm text-primary-600" />
                  </div>
                  {isUserMenuOpen && (
                    <div className="absolute right-0 top-full mt-3 w-64 bg-white rounded-xl shadow-2xl z-[999] border border-gray-200 overflow-hidden" style={{ animation: 'slideDown 0.2s ease-out' }}>
                      <div className="py-2 max-h-96 overflow-y-auto">
                        {/* User Info Header */}
                        <div className="px-4 py-3 border-b border-gray-200 bg-gray-50">
                          <p className="text-xs text-gray-500">Logged in as</p>
                          <p className="text-sm font-bold text-gray-800">{userData.username}</p>
                          {isAdmin && <p className="text-xs text-primary-600 font-semibold mt-1">👤 Administrator</p>}
                        </div>

                        {/* Menu Items */}
                        <ul className="divide-y divide-gray-100">
                          {isAdmin && (
                            <>
                              <li>
                                <Link
                                  to="/admin"
                                  className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-blue-50 transition-colors cursor-pointer"
                                >
                                  <Icon icon="mdi:view-dashboard" className="text-primary-600 text-lg flex-shrink-0" />
                                  <span className="font-medium">Dashboard</span>
                                </Link>
                              </li>
                              <li>
                                <Link
                                  to="/admin/requests"
                                  className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-blue-50 transition-colors cursor-pointer"
                                >
                                  <Icon icon="mdi:list-box" className="text-primary-600 text-lg flex-shrink-0" />
                                  <span className="font-medium">Requests</span>
                                </Link>
                              </li>
                              <li>
                                <Link
                                  to="/allDrivers"
                                  className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-blue-50 transition-colors cursor-pointer"
                                >
                                  <Icon icon="mdi:car-multiple" className="text-primary-600 text-lg flex-shrink-0" />
                                  <span className="font-medium">Drivers</span>
                                </Link>
                              </li>
                              <li>
                                <Link
                                  to="/createDriver"
                                  className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-blue-50 transition-colors cursor-pointer"
                                >
                                  <Icon icon="mdi:plus-circle" className="text-primary-600 text-lg flex-shrink-0" />
                                  <span className="font-medium">Create Driver</span>
                                </Link>
                              </li>
                              <li>
                                <Link
                                  to="/admin/users"
                                  className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-blue-50 transition-colors cursor-pointer"
                                >
                                  <Icon icon="mdi:account-multiple" className="text-primary-600 text-lg flex-shrink-0" />
                                  <span className="font-medium">Users</span>
                                </Link>
                              </li>
                              <li>
                                <Link
                                  to="/admin/settings"
                                  className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-blue-50 transition-colors cursor-pointer"
                                >
                                  <Icon icon="mdi:cog" className="text-primary-600 text-lg flex-shrink-0" />
                                  <span className="font-medium">Settings</span>
                                </Link>
                              </li>
                            </>
                          )}
                          <li>
                            <button
                              onClick={handleLogout}
                              className="w-full flex items-center gap-3 text-left px-4 py-3 text-red-600 hover:bg-red-50 transition-colors font-medium border-t border-gray-100"
                            >
                              <Icon icon="mdi:logout" className="text-lg flex-shrink-0" />
                              <span>Logout</span>
                            </button>
                          </li>
                        </ul>
                      </div>
                    </div>
                  )}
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

                {isAdmin && (
                  <div className="border-t border-dark-200 mt-4 pt-4">
                    <p className="px-4 text-sm font-bold text-dark-700 mb-2">
                      Admin Panel
                    </p>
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
                )}

                <div className="border-t border-dark-200 mt-4 pt-4 space-y-2">
                  {isLoggedIn ? (
                    <>
                      <div className="px-4 py-3 bg-primary-50 rounded-lg border border-primary-200">
                        <p className="text-sm font-medium text-primary-700">
                          {userData.username}
                        </p>
                      </div>
                      <button
                        onClick={handleLogout}
                        className="w-full btn-outline py-3"
                      >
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
