import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Icon } from '@iconify/react';
import axios from 'axios';
import io from 'socket.io-client';
import Button from '../ui/Button';
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import Modal from '../ui/Modal';

export default function AdminDashboard_Modern() {
  // State Management
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [showDispatchModal, setShowDispatchModal] = useState(false);
  const [dispatchStatus, setDispatchStatus] = useState('');
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    dispatched: 0,
    completed: 0,
    cancelled: 0,
  });
  const [refreshing, setRefreshing] = useState(false);
  const [filterStatus, setFilterStatus] = useState('');
  const [filterPriority, setFilterPriority] = useState('');
  const [socketConnected, setSocketConnected] = useState(false);

  // Socket.IO reference
  const socketRef = useRef(null);

  // Fetch requests from backend
  const fetchRequests = useCallback(async () => {
    try {
      setRefreshing(true);
      const token = localStorage.getItem('token');
      
      if (!token) {
        setError('Authentication required. Please login as admin.');
        setLoading(false);
        return;
      }

      const params = new URLSearchParams();
      if (filterStatus) params.append('status', filterStatus);
      if (filterPriority) params.append('priority', filterPriority);
      params.append('limit', 100);

      const response = await axios.get(
        `http://localhost:5000/api/admin/requests?${params.toString()}`,
        {
          headers: {
            'Authorization': `Bearer ${token}`,
          },
          withCredentials: true,
        }
      );

      if (response.data.success) {
        setRequests(response.data.data);
        setStats(response.data.stats);
        setError(null);
        console.log('✅ Requests fetched successfully:', response.data.data.length);
      }
    } catch (err) {
      console.error('❌ Error fetching requests:', err);
      if (err.response?.status === 401) {
        setError('Unauthorized. Please login with admin credentials.');
      } else if (err.response?.status === 403) {
        setError('Access denied. Admin access required.');
      } else {
        setError(err.response?.data?.message || 'Failed to fetch requests. Please try again.');
      }
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [filterStatus, filterPriority]);

  // Handle dispatch ambulance
  const handleDispatchAmbulance = async () => {
    try {
      const token = localStorage.getItem('token');
      
      const response = await axios.put(
        `http://localhost:5000/api/admin/requests/${selectedRequest._id}/status`,
        {
          requestId: selectedRequest._id,
          status: 'dispatched',
          notes: dispatchStatus || 'Ambulance dispatched to location',
        },
        {
          headers: {
            'Authorization': `Bearer ${token}`,
          },
          withCredentials: true,
        }
      );

      if (response.data.success) {
        console.log('✅ Ambulance dispatched successfully');
        
        // Update local state
        setRequests(requests.map(req => 
          req._id === selectedRequest._id 
            ? { ...req, status: 'dispatched' }
            : req
        ));
        
        setSelectedRequest({ ...selectedRequest, status: 'dispatched' });
        setShowDispatchModal(false);
        setDispatchStatus('');
        
        // Show success notification
        alert('Ambulance dispatched successfully! ✅');
      }
    } catch (err) {
      console.error('❌ Error dispatching ambulance:', err);
      alert('Failed to dispatch ambulance. Please try again.');
    }
  };

  // Handle mark as completed
  const handleMarkCompleted = async () => {
    try {
      const token = localStorage.getItem('token');
      
      const response = await axios.put(
        `http://localhost:5000/api/admin/requests/${selectedRequest._id}/status`,
        {
          requestId: selectedRequest._id,
          status: 'completed',
          notes: 'Emergency resolved',
        },
        {
          headers: {
            'Authorization': `Bearer ${token}`,
          },
          withCredentials: true,
        }
      );

      if (response.data.success) {
        console.log('✅ Request marked as completed');
        
        setRequests(requests.map(req => 
          req._id === selectedRequest._id 
            ? { ...req, status: 'completed' }
            : req
        ));
        
        setSelectedRequest({ ...selectedRequest, status: 'completed' });
        alert('Request marked as completed ✅');
      }
    } catch (err) {
      console.error('❌ Error marking as completed:', err);
      alert('Failed to update request.');
    }
  };

  // Format date
  const formatDate = (date) => {
    if (!date) return 'N/A';
    return new Date(date).toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  };

  // Get status color
  const getStatusColor = (status) => {
    const colors = {
      pending: 'warning',
      dispatched: 'info',
      completed: 'success',
      cancelled: 'danger',
    };
    return colors[status] || 'info';
  };

  // Get priority color
  const getPriorityColor = (priority) => {
    const colors = {
      low: 'info',
      medium: 'warning',
      high: 'danger',
    };
    return colors[priority] || 'info';
  };

  // Initialize Socket.IO and fetch initial data
  useEffect(() => {
    // Fetch initial requests
    fetchRequests();

    // Setup Socket.IO connection
    const token = localStorage.getItem('token');
    if (token) {
      socketRef.current = io('http://localhost:5000', {
        auth: {
          token,
        },
        reconnection: true,
        reconnectionAttempts: 5,
        reconnectionDelay: 1000,
      });

      socketRef.current.on('connect', () => {
        console.log('🔌 Connected to server via Socket.IO');
        setSocketConnected(true);

        // Join admin room
        socketRef.current.emit('admin:join', {
          role: 'admin',
          name: localStorage.getItem('userName') || 'Admin',
        });
      });

      socketRef.current.on('emergency:new', (emergencyData) => {
        console.log('🚨 New emergency request received:', emergencyData);
        
        // Add new request to the top of the list
        setRequests(prevRequests => [emergencyData, ...prevRequests]);
        
        // Update stats
        setStats(prev => ({
          ...prev,
          total: prev.total + 1,
          pending: prev.pending + 1,
        }));

        // Show notification
        console.log(`📢 New ${emergencyData.priority} priority ${emergencyData.emergencyType} at ${emergencyData.location}`);
      });

      socketRef.current.on('request:statusUpdated', (updateData) => {
        console.log('✏️ Request status updated:', updateData);
        
        // Update request in local state
        setRequests(prevRequests =>
          prevRequests.map(req =>
            req._id === updateData.id
              ? { ...req, status: updateData.status, updatedAt: updateData.updatedAt }
              : req
          )
        );

        // Update selected request if it's open
        if (selectedRequest?._id === updateData.id) {
          setSelectedRequest(prev => ({
            ...prev,
            status: updateData.status,
            updatedAt: updateData.updatedAt,
          }));
        }
      });

      socketRef.current.on('disconnect', () => {
        console.log('❌ Disconnected from server');
        setSocketConnected(false);
      });

      socketRef.current.on('error', (error) => {
        console.error('❌ Socket.IO error:', error);
      });
    }

    // Cleanup on unmount
    return () => {
      if (socketRef.current) {
        socketRef.current.disconnect();
      }
    };
  }, []);

  // Refresh button handler
  const handleRefresh = () => {
    fetchRequests();
  };

  // Statistics cards
  const statsCards = [
    {
      icon: 'mdi:phone',
      label: 'Total Requests',
      value: stats.total.toString(),
      change: `${stats.pending} pending`,
      color: 'primary',
    },
    {
      icon: 'mdi:ambulance',
      label: 'Dispatched',
      value: stats.dispatched.toString(),
      change: 'In progress',
      color: 'success',
    },
    {
      icon: 'mdi:check-circle',
      label: 'Completed',
      value: stats.completed.toString(),
      change: `${((stats.completed / (stats.total || 1)) * 100).toFixed(1)}% success`,
      color: 'info',
    },
    {
      icon: 'mdi:wifi',
      label: 'Real-time Status',
      value: socketConnected ? 'Connected' : 'Offline',
      change: socketConnected ? '🟢 Live' : '🔴 Offline',
      color: socketConnected ? 'success' : 'danger',
    },
  ];

  return (
    <div className="min-h-screen bg-dark-50 py-8 px-4 sm:px-6 lg:px-8 pt-24">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 animate-slideInDown">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-dark-900 mb-2">
                Admin Dashboard
              </h1>
              <p className="text-dark-600">
                Monitor and manage emergency requests in real-time.
                {socketConnected && ' ✅ Real-time connection active'}
              </p>
            </div>
            <Button 
              variant="primary" 
              onClick={handleRefresh}
              disabled={refreshing}
            >
              <Icon icon="mdi:refresh" className={`text-lg ${refreshing ? 'animate-spin' : ''}`} />
              {refreshing ? 'Refreshing...' : 'Refresh'}
            </Button>
          </div>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="mb-8 p-4 bg-danger bg-opacity-10 border border-danger border-opacity-20 rounded-lg text-danger">
            <div className="flex items-center gap-3">
              <Icon icon="mdi:alert-circle" className="text-2xl" />
              <p>{error}</p>
            </div>
          </div>
        )}

        {/* Statistics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {statsCards.map((stat, index) => (
            <Card
              key={index}
              variant="elevated"
              className="animate-slideInUp hover:scale-105 transition-transform"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-start justify-between mb-4">
                <div
                  className={`w-12 h-12 rounded-lg flex items-center justify-center text-xl bg-${stat.color}-100 text-${stat.color}-600`}
                >
                  <Icon icon={stat.icon} />
                </div>
                <Badge variant={stat.color} size="sm">
                  {stat.change}
                </Badge>
              </div>
              <p className="text-dark-600 text-sm font-medium mb-1">{stat.label}</p>
              <p className="text-3xl font-bold text-dark-900">{stat.value}</p>
            </Card>
          ))}
        </div>

        {/* Filters */}
        <Card variant="elevated" className="mb-6 p-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-dark-700 mb-2">
                Filter by Status
              </label>
              <select
                value={filterStatus}
                onChange={(e) => {
                  setFilterStatus(e.target.value);
                  setLoading(true);
                }}
                className="w-full px-3 py-2 border border-dark-300 rounded-lg bg-white text-dark-900 focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="">All Statuses</option>
                <option value="pending">Pending</option>
                <option value="dispatched">Dispatched</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-dark-700 mb-2">
                Filter by Priority
              </label>
              <select
                value={filterPriority}
                onChange={(e) => {
                  setFilterPriority(e.target.value);
                  setLoading(true);
                }}
                className="w-full px-3 py-2 border border-dark-300 rounded-lg bg-white text-dark-900 focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="">All Priorities</option>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
            <div className="flex items-end">
              <Button 
                variant="outline" 
                onClick={() => {
                  setFilterStatus('');
                  setFilterPriority('');
                }}
                className="w-full"
              >
                Clear Filters
              </Button>
            </div>
          </div>
        </Card>

        {/* Requests Table */}
        <Card variant="elevated" className="overflow-hidden animate-slideInUp">
          {/* Header */}
          <div className="flex items-center justify-between pb-6 border-b border-dark-200 mb-6 p-6">
            <h2 className="text-2xl font-bold text-dark-900">Recent Requests</h2>
            <span className="text-sm text-dark-600">
              {loading ? 'Loading...' : `Showing ${requests.length} request(s)`}
            </span>
          </div>

          {/* Loading State */}
          {loading && (
            <div className="p-20 text-center">
              <Icon icon="mdi:loading" className="text-4xl text-primary-600 animate-spin mx-auto mb-4" />
              <p className="text-dark-600">Loading requests...</p>
            </div>
          )}

          {/* Empty State */}
          {!loading && requests.length === 0 && (
            <div className="p-20 text-center">
              <Icon icon="mdi:inbox-outline" className="text-4xl text-dark-400 mx-auto mb-4" />
              <p className="text-dark-600">No requests found. Emergency requests will appear here.</p>
            </div>
          )}

          {/* Table */}
          {!loading && requests.length > 0 && (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-dark-200 bg-dark-50">
                    <th className="text-left px-4 py-3 font-semibold text-dark-700 text-sm">
                      User
                    </th>
                    <th className="text-left px-4 py-3 font-semibold text-dark-700 text-sm">
                      Location
                    </th>
                    <th className="text-left px-4 py-3 font-semibold text-dark-700 text-sm">
                      Emergency
                    </th>
                    <th className="text-left px-4 py-3 font-semibold text-dark-700 text-sm">
                      Status
                    </th>
                    <th className="text-left px-4 py-3 font-semibold text-dark-700 text-sm">
                      Priority
                    </th>
                    <th className="text-left px-4 py-3 font-semibold text-dark-700 text-sm">
                      Time
                    </th>
                    <th className="text-left px-4 py-3 font-semibold text-dark-700 text-sm">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {requests.map((request) => (
                    <tr
                      key={request._id}
                      className="border-b border-dark-100 hover:bg-dark-50 transition-colors group"
                    >
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-400 to-secondary-400 flex items-center justify-center text-white font-semibold">
                            {request.name?.charAt(0)?.toUpperCase() || '?'}
                          </div>
                          <div>
                            <p className="font-medium text-dark-900">{request.name || 'Unknown'}</p>
                            <p className="text-xs text-dark-600">{request.phone || 'N/A'}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-4 text-sm text-dark-700 group-hover:text-primary-600 transition-colors">
                        📍 {request.location || 'N/A'}
                      </td>
                      <td className="px-4 py-4">
                        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium bg-warning bg-opacity-10 text-warning">
                          <Icon icon="mdi:alert-circle" />
                          {request.emergencyType || 'Unknown'}
                        </span>
                      </td>
                      <td className="px-4 py-4">
                        <Badge variant={getStatusColor(request.status)} size="sm">
                          {request.status?.charAt(0).toUpperCase() + request.status?.slice(1)}
                        </Badge>
                      </td>
                      <td className="px-4 py-4">
                        <Badge variant={getPriorityColor(request.priority)} size="sm">
                          {request.priority?.toUpperCase()}
                        </Badge>
                      </td>
                      <td className="px-4 py-4 text-sm text-dark-700">
                        {formatDate(request.timestamp)}
                      </td>
                      <td className="px-4 py-4">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => {
                            setSelectedRequest(request);
                            setShowModal(true);
                          }}
                          className="text-primary-600 hover:text-primary-700"
                        >
                          <Icon icon="mdi:eye" className="text-lg" />
                          View
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>
      </div>

      {/* Details Modal */}
      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title="Request Details"
        size="lg"
        footer={
          selectedRequest?.status === 'pending' ? (
            <>
              <Button variant="ghost" onClick={() => setShowModal(false)}>
                Close
              </Button>
              <Button 
                variant="primary"
                onClick={() => {
                  setShowDispatchModal(true);
                }}
              >
                <Icon icon="mdi:ambulance" className="text-lg" />
                Dispatch Ambulance
              </Button>
            </>
          ) : (
            <>
              <Button variant="ghost" onClick={() => setShowModal(false)}>
                Close
              </Button>
              {selectedRequest?.status === 'dispatched' && (
                <Button 
                  variant="primary"
                  onClick={handleMarkCompleted}
                >
                  <Icon icon="mdi:check-circle" className="text-lg" />
                  Mark Completed
                </Button>
              )}
            </>
          )
        }
      >
        {selectedRequest && (
          <div className="space-y-6">
            {/* User Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <p className="text-sm text-dark-600 mb-2">Full Name</p>
                <p className="text-lg font-semibold text-dark-900">
                  {selectedRequest.name || 'N/A'}
                </p>
              </div>
              <div>
                <p className="text-sm text-dark-600 mb-2">Phone Number</p>
                <a
                  href={`tel:${selectedRequest.phone}`}
                  className="text-lg font-semibold text-primary-600 hover:text-primary-700"
                >
                  {selectedRequest.phone || 'N/A'}
                </a>
              </div>
              <div>
                <p className="text-sm text-dark-600 mb-2">Email</p>
                <p className="text-base text-dark-900">{selectedRequest.email || 'N/A'}</p>
              </div>
              <div>
                <p className="text-sm text-dark-600 mb-2">Requested At</p>
                <p className="text-base text-dark-900">{formatDate(selectedRequest.timestamp)}</p>
              </div>
            </div>

            {/* Location & Coordinates */}
            <div className="bg-dark-50 rounded-lg p-4 space-y-3">
              <div className="flex items-start gap-3">
                <Icon icon="mdi:map-marker" className="text-2xl text-danger text-opacity-70 mt-1" />
                <div className="flex-1">
                  <p className="text-sm text-dark-600 mb-1">Location Address</p>
                  <p className="text-base font-semibold text-dark-900">
                    {selectedRequest.location || 'N/A'}
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-dark-600 mb-1">Latitude</p>
                  <p className="font-mono text-dark-900">{selectedRequest.latitude?.toFixed(6)}</p>
                </div>
                <div>
                  <p className="text-dark-600 mb-1">Longitude</p>
                  <p className="font-mono text-dark-900">{selectedRequest.longitude?.toFixed(6)}</p>
                </div>
              </div>
              <a
                href={`https://www.google.com/maps/?q=${selectedRequest.latitude},${selectedRequest.longitude}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 mt-2"
              >
                <Icon icon="mdi:external-link" />
                Open in Google Maps
              </a>
            </div>

            {/* Emergency Details */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div>
                <p className="text-sm text-dark-600 mb-2">Emergency Type</p>
                <Badge variant="warning" size="md">
                  {selectedRequest.emergencyType || 'Unknown'}
                </Badge>
              </div>
              <div>
                <p className="text-sm text-dark-600 mb-2">Priority</p>
                <Badge
                  variant={getPriorityColor(selectedRequest.priority)}
                  size="md"
                >
                  {selectedRequest.priority?.toUpperCase()}
                </Badge>
              </div>
              <div>
                <p className="text-sm text-dark-600 mb-2">Status</p>
                <Badge
                  variant={getStatusColor(selectedRequest.status)}
                  size="md"
                >
                  {selectedRequest.status?.charAt(0).toUpperCase() +
                    selectedRequest.status?.slice(1)}
                </Badge>
              </div>
            </div>

            {/* Additional Details */}
            {(selectedRequest.description || selectedRequest.landmark || selectedRequest.building) && (
              <div className="bg-dark-50 rounded-lg p-4 space-y-3">
                {selectedRequest.description && (
                  <div>
                    <p className="text-sm text-dark-600 mb-1">Description</p>
                    <p className="text-base text-dark-900">{selectedRequest.description}</p>
                  </div>
                )}
                {selectedRequest.landmark && (
                  <div>
                    <p className="text-sm text-dark-600 mb-1">Landmark</p>
                    <p className="text-base text-dark-900">{selectedRequest.landmark}</p>
                  </div>
                )}
                {selectedRequest.building && (
                  <div>
                    <p className="text-sm text-dark-600 mb-1">Building/Room</p>
                    <p className="text-base text-dark-900">{selectedRequest.building}</p>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </Modal>

      {/* Dispatch Modal */}
      <Modal
        isOpen={showDispatchModal}
        onClose={() => {
          setShowDispatchModal(false);
          setDispatchStatus('');
        }}
        title="Dispatch Ambulance"
        size="md"
        footer={
          <>
            <Button 
              variant="ghost" 
              onClick={() => {
                setShowDispatchModal(false);
                setDispatchStatus('');
              }}
            >
              Cancel
            </Button>
            <Button 
              variant="primary"
              onClick={handleDispatchAmbulance}
            >
              <Icon icon="mdi:ambulance" className="text-lg" />
              Confirm Dispatch
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          <div>
            <p className="text-sm text-dark-600 mb-2">Request Details</p>
            <div className="bg-dark-50 rounded-lg p-3 space-y-2 text-sm">
              <p><strong>Patient:</strong> {selectedRequest?.name}</p>
              <p><strong>Location:</strong> {selectedRequest?.location}</p>
              <p><strong>Emergency:</strong> {selectedRequest?.emergencyType}</p>
              <p><strong>Priority:</strong> {selectedRequest?.priority?.toUpperCase()}</p>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-dark-700 mb-2">
              Dispatch Notes (Optional)
            </label>
            <textarea
              value={dispatchStatus}
              onChange={(e) => setDispatchStatus(e.target.value)}
              placeholder="e.g., Ambulance unit 5 assigned, ETA 5 minutes..."
              className="w-full px-3 py-2 border border-dark-300 rounded-lg bg-white text-dark-900 focus:outline-none focus:ring-2 focus:ring-primary-500"
              rows="3"
            />
          </div>
          <p className="text-xs text-dark-600">
            ⚠️ Confirming dispatch will notify the patient and assigned drivers of the emergency.
          </p>
        </div>
      </Modal>
    </div>
  );
}
