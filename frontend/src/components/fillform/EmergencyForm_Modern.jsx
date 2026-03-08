import React, { useEffect, useState, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
// Note: we avoid importing '@react-google-maps/api' to prevent build-time dependency.
// Google Maps will be loaded dynamically in `GoogleLocationPicker` when an API key is set.
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import ReactDOMServer from 'react-dom/server';
import axios from 'axios';
import { Icon } from '@iconify/react';
import Button from '../ui/Button';
import Input from '../ui/Input';
import Card from '../ui/Card';
import Alert from '../ui/Alert';
import Badge from '../ui/Badge';

export default function EmergencyForm_Modern() {
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
    reset,
  } = useForm({
    mode: 'onBlur',
  });

  // Map / location state
  const [position, setPosition] = useState(null);
  const [manualPosition, setManualPosition] = useState(null);
  const [address, setAddress] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [locationError, setLocationError] = useState('');
  const [locationAccuracy, setLocationAccuracy] = useState(null);
  const [lastLocationTime, setLastLocationTime] = useState(null);
  const [isAutoTracking, setIsAutoTracking] = useState(true);
  const mapRef = useRef(null);
  const watchIdRef = useRef(null);

  const GOOGLE_MAPS_API_KEY = process.env.REACT_APP_GOOGLE_MAPS_API_KEY || null;

  // Reverse geocode using Nominatim
  const reverseGeocode = async (lat, lng) => {
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}`
      );
      const data = await response.json();
      if (data && data.display_name) {
        setAddress(data.display_name);
      }
    } catch (err) {
      console.error('Reverse geocode error:', err);
    }
  };

  // Handle geolocation errors
  const handleLocationError = (error) => {
    setIsLoading(false);
    let errorMsg = '';
    
    switch (error.code) {
      case error.PERMISSION_DENIED:
        errorMsg = 'Location permission denied. Please enable it in browser settings to use auto-detection.';
        break;
      case error.POSITION_UNAVAILABLE:
        errorMsg = 'Location unavailable. Please try again or select location manually.';
        break;
      case error.TIMEOUT:
        errorMsg = 'Location request timed out. Please try again.';
        break;
      default:
        errorMsg = 'Unable to get your location. You can select it manually on the map.';
    }
    
    setLocationError(errorMsg);
    console.error('Geolocation error:', errorMsg, error);
  };

  // Custom SVG Icon copied from Fillform
  const SvgIcon = () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="32"
      color="red"
      height="32"
      viewBox="0 0 1200 1200">
      <path
        fill="currentColor"
        d="M600 0C350.178 0 147.656 202.521 147.656 452.344c0 83.547 16.353 169.837 63.281 232.031L600 1200l389.062-515.625c42.625-56.49 63.281-156.356 63.281-232.031C1052.344 202.521 849.822 0 600 0m0 261.987c105.116 0 190.356 85.241 190.356 190.356C790.356 557.46 705.116 642.7 600 642.7s-190.356-85.24-190.356-190.356S494.884 261.987 600 261.987"
      />
    </svg>
  );

  const svgString = ReactDOMServer.renderToStaticMarkup(<SvgIcon />);

  const customIcon = L.divIcon({
    className: 'custom-icon',
    html: `<div>${svgString}</div>`,
    iconSize: [24, 24],
    iconAnchor: [12, 24],
  });

  // Fetch user's location with real-time tracking
  useEffect(() => {
    if (!navigator.geolocation) {
      setLocationError('Geolocation is not supported by your browser.');
      setIsLoading(false);
      return;
    }

    // High accuracy options for better precision
    const geolocationOptions = {
      enableHighAccuracy: true,
      timeout: 10000,
      maximumAge: 0,
    };

    // Function to handle successful location
    const onLocationSuccess = (pos) => {
      const { latitude, longitude, accuracy } = pos.coords;
      setPosition([latitude, longitude]);
      setLocationAccuracy(Math.round(accuracy));
      setLastLocationTime(new Date().toLocaleTimeString());
      setLocationError('');
      setIsLoading(false);
      
      // Reverse geocode the detected location
      reverseGeocode(latitude, longitude);
    };

    // Get initial position
    navigator.geolocation.getCurrentPosition(
      onLocationSuccess,
      handleLocationError,
      geolocationOptions
    );

    // Watch position for real-time updates
    if (isAutoTracking) {
      watchIdRef.current = navigator.geolocation.watchPosition(
        onLocationSuccess,
        handleLocationError,
        geolocationOptions
      );
    }

    // Cleanup
    return () => {
      if (watchIdRef.current) {
        navigator.geolocation.clearWatch(watchIdRef.current);
      }
    };
  }, [isAutoTracking]);

  // Update form values when position or address changes
  useEffect(() => {
    const currentPosition = manualPosition || position;
    if (currentPosition) {
      setValue('latitude', currentPosition[0]);
      setValue('longitude', currentPosition[1]);
    }
  }, [position, manualPosition, setValue]);

  useEffect(() => {
    if (address) setValue('location', address);
  }, [address, setValue]);

  // Leaflet map click handler to set manual position and reverse-geocode via Nominatim
  const LocationMarker = () => {
    useMapEvents({
      click(e) {
        const lat = e.latlng.lat;
        const lng = e.latlng.lng;
        setManualPosition([lat, lng]);
        setIsAutoTracking(false); // Stop auto-tracking when user manually selects
        reverseGeocode(lat, lng);
      },
    });

    return (manualPosition || position) ? (
      <Marker position={manualPosition || position} icon={customIcon} />
    ) : null;
  };

  // Function to manually refresh location
  const refreshLocation = () => {
    setIsLoading(true);
    setLocationError('');
    setIsAutoTracking(true);
    
    if (navigator.geolocation) {
      const geolocationOptions = {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      };

      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const { latitude, longitude, accuracy } = pos.coords;
          setPosition([latitude, longitude]);
          setLocationAccuracy(Math.round(accuracy));
          setLastLocationTime(new Date().toLocaleTimeString());
          setManualPosition(null);
          setLocationError('');
          setIsLoading(false);
          reverseGeocode(latitude, longitude);
        },
        handleLocationError,
        geolocationOptions
      );
    }
  };

  // Google Maps picker (optional) - dynamic JS API loader (no package required)
  const GoogleLocationPicker = () => {
    const [loaded, setLoaded] = useState(false);
    const mapDivRef = useRef(null);
    const mapInstanceRef = useRef(null);

    useEffect(() => {
      if (!GOOGLE_MAPS_API_KEY) return;
      if (window.google && window.google.maps) {
        setLoaded(true);
        return;
      }
      const script = document.createElement('script');
      script.src = `https://maps.googleapis.com/maps/api/js?key=${GOOGLE_MAPS_API_KEY}`;
      script.async = true;
      script.defer = true;
      script.onload = () => setLoaded(true);
      script.onerror = () => console.error('Google Maps script load error');
      document.head.appendChild(script);
      return () => {
        try { document.head.removeChild(script); } catch (e) {}
      };
    }, []);

    useEffect(() => {
      if (!loaded) return;
      const center = manualPosition
        ? { lat: manualPosition[0], lng: manualPosition[1] }
        : position
        ? { lat: position[0], lng: position[1] }
        : { lat: 20, lng: 0 };

      mapInstanceRef.current = new window.google.maps.Map(mapDivRef.current, {
        center,
        zoom: manualPosition || position ? 13 : 2,
      });

      let marker = null;
      if (manualPosition || position) {
        marker = new window.google.maps.Marker({ position: center, map: mapInstanceRef.current });
      }

      const listener = mapInstanceRef.current.addListener('click', (e) => {
        const lat = e.latLng.lat();
        const lng = e.latLng.lng();
        setManualPosition([lat, lng]);
        if (marker) marker.setMap(null);
        marker = new window.google.maps.Marker({ position: { lat, lng }, map: mapInstanceRef.current });

        if (window.google && window.google.maps && window.google.maps.Geocoder) {
          const geocoder = new window.google.maps.Geocoder();
          geocoder.geocode({ location: { lat, lng } }, (results, status) => {
            if (status === 'OK' && results[0]) setAddress(results[0].formatted_address);
          });
        } else if (GOOGLE_MAPS_API_KEY) {
          fetch(`https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=${GOOGLE_MAPS_API_KEY}`)
            .then((r) => r.json())
            .then((json) => {
              if (json && json.results && json.results[0]) setAddress(json.results[0].formatted_address);
            })
            .catch(() => {});
        }
      });

      return () => {
        if (listener && window.google && window.google.maps && window.google.maps.event) {
          window.google.maps.event.removeListener(listener);
        }
        mapInstanceRef.current = null;
      };
    }, [loaded, position, manualPosition]);

    if (!GOOGLE_MAPS_API_KEY) return <div className="p-4">Google Maps API key not set.</div>;
    if (!loaded) return <div className="p-6">Loading Google Maps...</div>;

    return <div ref={mapDivRef} style={{ height: '100%', minHeight: 360, width: '100%' }} />;
  };

  const [apiError, setApiError] = React.useState('');
  const [success, setSuccess] = React.useState(false);
  const userPhone = localStorage.getItem('userPhone') || '';
  const userName = localStorage.getItem('userName') || '';

  const onSubmit = async (data) => {
    setApiError('');
    setSuccess(false);

    // Validate that location is set
    const finalPosition = manualPosition || position;
    if (!finalPosition) {
      setApiError('Please enable location access or select a location on the map.');
      return;
    }

    // Validate required fields
    const requiredFields = ['name', 'phone', 'emergencyType', 'location', 'consent'];
    const missingFields = requiredFields.filter(field => !data[field] || data[field].toString().trim() === '');
    
    if (missingFields.length > 0) {
      setApiError(`Please fill in all required fields: ${missingFields.join(', ')}`);
      return;
    }

    try {
      console.log('📋 Submitting emergency request with data:', {
        name: data.name,
        phone: data.phone,
        emergencyType: data.emergencyType,
        priority: data.priority,
        latitude: finalPosition[0],
        longitude: finalPosition[1],
        location: address || data.location,
        timestamp: new Date().toISOString(),
      });

      // Prepare form data
      const submitData = new FormData();
      submitData.append('name', data.name.trim());
      submitData.append('phone', data.phone.trim());
      submitData.append('emergencyType', data.emergencyType);
      submitData.append('priority', data.priority || 'medium');
      submitData.append('latitude', String(finalPosition[0]));
      submitData.append('longitude', String(finalPosition[1]));
      submitData.append('location', (address || data.location).trim());
      submitData.append('description', data.description || '');
      submitData.append('landmark', data.landmark || '');
      submitData.append('building', data.building || '');
      submitData.append('timestamp', new Date().toISOString());

      const response = await axios.post(
        'http://localhost:5000/api/submit',
        submitData,
        {
          withCredentials: true,
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('token')}`,
            'Content-Type': 'multipart/form-data',
          },
          timeout: 15000,
        }
      );

      if (response.status === 201) {
        console.log('✅ Emergency request submitted successfully:', response.data);
        setSuccess(true);
        reset();
        setManualPosition(null);
        setPosition(null);
        setAddress('');
        
        // Auto-hide success message after 5 seconds
        setTimeout(() => setSuccess(false), 5000);
        
        // Optional: Redirect after 3 seconds
        // setTimeout(() => window.location.href = '/', 3000);
      }
    } catch (error) {
      console.error('❌ Submission error:', {
        status: error.response?.status,
        statusText: error.response?.statusText,
        data: error.response?.data,
        message: error.message,
        config: {
          url: error.config?.url,
          method: error.config?.method,
          data: error.config?.data,
        },
      });

      // Detailed error handling
      if (!error.response) {
        setApiError(
          'Network error: Unable to connect to the server. Please check your internet connection and try again.'
        );
      } else if (error.response.status === 400) {
        setApiError(`Validation error: ${error.response.data.message || 'Please check your input data.'}`);
      } else if (error.response.status === 401) {
        setApiError('Authentication failed: Please log in again.');
      } else if (error.response.status === 403) {
        setApiError('Permission denied: You are not authorized to submit requests.');
      } else if (error.response.status === 409) {
        setApiError('Conflict: This request already exists. Please try again in a moment.');
      } else if (error.response.status === 500) {
        setApiError('Server error: The server encountered an issue. Please try again later.');
      } else if (error.code === 'ECONNABORTED') {
        setApiError('Request timeout: The submission took too long. Please try again.');
      } else {
        setApiError(
          error.response?.data?.message ||
          `Failed to submit emergency request (${error.response?.status}). Please try again.`
        );
      }
    }
  };

  const emergencyTypes = [
    'Chest Pain',
    'Difficulty Breathing',
    'Severe Bleeding',
    'Accident/Trauma',
    'Unconsciousness',
    'Severe Burn',
    'Choking',
    'Poisoning',
    'Other',
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-dark-50 to-primary-50 px-4 pt-28">
      <div className="max-w-2xl mx-auto py-8">
        {/* Header */}
        <div className="text-center mb-12 animate-slideInDown">
          <Badge variant="danger" size="md" className="justify-center mb-4">
            ⚠️ Emergency Request
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold text-dark-900 mb-4">
            Request Emergency Ambulance
          </h1>
          <p className="text-lg text-dark-600">
            Provide your emergency details. Help will be dispatched immediately to your location.
          </p>
        </div>

        {/* Success Alert */}
        {success && (
          <Alert
            type="success"
            title="Request Submitted!"
            message="Your emergency request has been submitted. An ambulance will be dispatched to your location shortly."
            className="mb-6 animate-slideInUp"
            dismissible
          />
        )}

        {/* Error Alert */}
        {apiError && (
          <Alert
            type="error"
            title="Error"
            message={apiError}
            className="mb-6 animate-slideInUp"
            dismissible
          />
        )}

        {/* Form Card */}
        <Card variant="elevated" className="animate-slideInUp">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
            {/* User Info Section */}
            <div className="bg-gradient-to-r from-primary-50 to-secondary-50 rounded-lg p-6 border border-primary-200">
              <h2 className="text-lg font-bold text-dark-900 mb-4 flex items-center gap-2">
                <Icon icon="mdi:person" className="text-xl text-primary-600" />
                Personal Information
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input
                  label="Full Name"
                  type="text"
                  placeholder="Your name"
                  id="name"
                  required
                  defaultValue={userName}
                  {...register('name', {
                    required: 'Name is required',
                  })}
                  error={errors.name?.message}
                />
                <Input
                  label="Phone Number"
                  type="tel"
                  placeholder="+1 (555) 123-4567"
                  id="phone"
                  required
                  defaultValue={userPhone}
                  {...register('phone', {
                    required: 'Phone number is required',
                    pattern: {
                      value: /^[+]?[(]?[0-9]{1,4}[)]?[-\s.]?[(]?[0-9]{1,4}[)]?[-\s.]?[0-9]{1,9}$/,
                      message: 'Invalid phone number',
                    },
                  })}
                  error={errors.phone?.message}
                />
              </div>
            </div>

            {/* Location Section */}
            <div className="bg-gradient-to-r from-secondary-50 to-primary-50 rounded-lg p-6 border border-secondary-200">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-dark-900 flex items-center gap-2">
                  <Icon icon="mdi:map-marker" className="text-xl text-danger" />
                  Location Details
                </h2>
                <button
                  type="button"
                  onClick={refreshLocation}
                  disabled={isLoading}
                  className="flex items-center gap-2 px-3 py-2 bg-primary-600 hover:bg-primary-700 text-white text-sm rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Icon icon="mdi:refresh" className={`text-lg ${isLoading ? 'animate-spin' : ''}`} />
                  {isLoading ? 'Detecting...' : 'Refresh'}
                </button>
              </div>

              {/* Location Status Indicator */}
              {locationError && (
                <div className="mb-4 p-3 bg-danger bg-opacity-10 border border-danger rounded-lg flex items-start gap-2">
                  <Icon icon="mdi:alert-circle" className="text-danger text-lg flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-danger">{locationError}</span>
                </div>
              )}

              {/* Location Status Info */}
              {position && !locationError && (
                <div className="mb-4 p-3 bg-success bg-opacity-10 border border-success rounded-lg space-y-2">
                  <div className="flex items-center gap-2">
                    <Icon icon="mdi:check-circle" className="text-success text-lg" />
                    <span className="text-sm font-medium text-success">Location detected successfully</span>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-xs text-dark-700">
                    <div>
                      <p className="font-medium">Lat</p>
                      <p>{position[0].toFixed(6)}</p>
                    </div>
                    <div>
                      <p className="font-medium">Lon</p>
                      <p>{position[1].toFixed(6)}</p>
                    </div>
                    <div>
                      <p className="font-medium">Accuracy</p>
                      <p>{locationAccuracy ? `${locationAccuracy}m` : 'N/A'}</p>
                    </div>
                    <div>
                      <p className="font-medium">Updated</p>
                      <p>{lastLocationTime || 'Just now'}</p>
                    </div>
                  </div>
                  <label className="flex items-center gap-2 mt-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={isAutoTracking}
                      onChange={(e) => setIsAutoTracking(e.target.checked)}
                      className="w-4 h-4 rounded"
                    />
                    <span className="text-xs text-dark-700">Auto-track my movement</span>
                  </label>
                </div>
              )}

              <div className="space-y-4">
                <Input
                  label="Full Address"
                  type="text"
                  placeholder="Street address, city, postal code"
                  id="location"
                  required
                  {...register('location', {
                    required: 'Location is required',
                    minLength: {
                      value: 5,
                      message: 'Please provide a complete address',
                    },
                  })}
                  error={errors.location?.message}
                  value={address}
                  readOnly
                />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="Landmark (Optional)"
                    type="text"
                    placeholder="e.g., Near City Hospital"
                    id="landmark"
                    {...register('landmark')}
                  />
                  <Input
                    label="Building/Apartment Number"
                    type="text"
                    placeholder="e.g., Apt 4B, Building 5"
                    id="building"
                    {...register('building')}
                  />
                </div>

                {/* Map picker */}
                <div className="mt-4 rounded-lg overflow-hidden shadow-md border-2 border-dark-200" style={{height: 360}}>
                  {isLoading ? (
                    <div className="h-full flex items-center justify-center bg-dark-50">
                      <div className="text-center">
                        <Icon icon="mdi:loading" className="text-4xl text-primary-600 animate-spin mx-auto mb-2" />
                        <p className="text-dark-700">Detecting your location...</p>
                      </div>
                    </div>
                  ) : GOOGLE_MAPS_API_KEY ? (
                    <GoogleLocationPicker />
                  ) : (
                    <MapContainer
                      center={manualPosition || position || [20, 0]}
                      zoom={manualPosition || position ? 13 : 2}
                      style={{ height: '100%', width: '100%' }}>
                      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" attribution="© OpenStreetMap contributors" />
                      <LocationMarker />
                    </MapContainer>
                  )}
                </div>
                <p className="text-xs text-dark-600 text-center">Click on the map to select a different location</p>
              </div>
            </div>

            {/* Emergency Section */}
            <div className="border-2 border-warning border-opacity-50 rounded-lg p-6 bg-warning bg-opacity-5">
              <h2 className="text-lg font-bold text-dark-900 mb-4 flex items-center gap-2">
                <Icon icon="mdi:alert-circle" className="text-xl text-warning" />
                Emergency Details
              </h2>

              {/* Emergency Type */}
              <div className="mb-6">
                <label className="label">Emergency Type *</label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {emergencyTypes.map((type) => (
                    <label
                      key={type}
                      className="flex items-center p-3 rounded-lg border-2 border-dark-200 hover:border-primary-600 hover:bg-primary-50 cursor-pointer transition-all"
                    >
                      <input
                        type="radio"
                        value={type}
                        {...register('emergencyType', {
                          required: 'Please select an emergency type',
                        })}
                        className="w-4 h-4 text-primary-600"
                      />
                      <span className="ml-2 text-sm text-dark-700">{type}</span>
                    </label>
                  ))}
                </div>
                {errors.emergencyType && (
                  <p className="text-danger text-sm mt-2 flex items-center gap-1">
                    <span>⚠️</span> {errors.emergencyType.message}
                  </p>
                )}
              </div>

              {/* Description */}
              <div>
                <label htmlFor="description" className="label">
                  Additional Details
                </label>
                <textarea
                  id="description"
                  placeholder="Describe the emergency situation (symptoms, injuries, etc.)"
                  rows={4}
                  className="input"
                  {...register('description', {
                    maxLength: {
                      value: 500,
                      message: 'Description must be less than 500 characters',
                    },
                  })}
                />
                {errors.description && (
                  <p className="text-danger text-sm mt-2 flex items-center gap-1">
                    <span>⚠️</span> {errors.description.message}
                  </p>
                )}
              </div>
            </div>

            {/* Priority Section */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { value: 'low', label: 'Low Priority', icon: 'mdi:alert-circle-outline' },
                { value: 'medium', label: 'Medium Priority', icon: 'mdi:alert' },
                { value: 'high', label: 'High Priority', icon: 'mdi:alert-circle' },
              ].map((priority) => (
                <label
                  key={priority.value}
                  className="flex items-start p-4 rounded-lg border-2 border-dark-200 hover:border-primary-600 hover:bg-primary-50 cursor-pointer transition-all"
                >
                  <input
                    type="radio"
                    value={priority.value}
                    {...register('priority', {
                      required: 'Please select a priority level',
                    })}
                    className="w-4 h-4 text-primary-600 mt-1"
                  />
                  <div className="ml-3">
                    <div className="flex items-center gap-2">
                      <Icon icon={priority.icon} className="text-lg" />
                      <span className="font-medium text-dark-900">
                        {priority.label}
                      </span>
                    </div>
                  </div>
                </label>
              ))}
            </div>
            {errors.priority && (
              <p className="text-danger text-sm flex items-center gap-1">
                <span>⚠️</span> {errors.priority.message}
              </p>
            )}

            {/* Consent */}
            <label className="flex items-start gap-3 p-4 rounded-lg bg-dark-50 border border-dark-200">
              <input
                type="checkbox"
                {...register('consent', {
                  required: 'You must consent to proceed',
                })}
                className="w-5 h-5 rounded border-dark-300 text-primary-600 mt-1 flex-shrink-0"
              />
              <span className="text-sm text-dark-700">
                I confirm that the information provided is accurate and authorize eCare to dispatch
                an ambulance to my location. I understand emergency services may be dispatched based
                on this information.
              </span>
            </label>
            {errors.consent && (
              <p className="text-danger text-sm flex items-center gap-1">
                <span>⚠️</span> {errors.consent.message}
              </p>
            )}

            <input type="hidden" {...register('latitude')} />
            <input type="hidden" {...register('longitude')} />

            {/* Submit Button */}
            <Button
              type="submit"
              variant="danger"
              size="block"
              isLoading={isSubmitting}
              disabled={isSubmitting}
              className="text-lg py-4 font-bold"
            >
              {isSubmitting ? (
                <>
                  <Icon icon="mdi:loading" className="animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <Icon icon="mdi:ambulance" className="text-xl" />
                  Request Ambulance Now
                </>
              )}
            </Button>

            {/* Emergency Contact Info */}
            <div className="bg-danger bg-opacity-10 border-l-4 border-danger rounded p-4 text-center">
              <p className="text-sm text-dark-700 mb-2">For life-threatening emergencies, call:</p>
              <a
                href="tel:911"
                className="text-3xl font-bold text-danger hover:text-red-700 transition-colors block mb-2"
              >
                911
              </a>
              <p className="text-xs text-dark-600">Available 24/7</p>
            </div>
          </form>
        </Card>

        {/* Information Box */}
        <Card variant="bordered" className="mt-8 bg-dark-50">
          <div className="space-y-3">
            <h3 className="font-bold text-dark-900 flex items-center gap-2">
              <Icon icon="mdi:information" className="text-lg text-info" />
              What Happens Next?
            </h3>
            <ol className="space-y-2 text-dark-700 text-sm">
              <li className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-primary-600 text-white text-xs font-bold flex-shrink-0">
                  1
                </span>
                <span>Your request is received and verified</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-primary-600 text-white text-xs font-bold flex-shrink-0">
                  2
                </span>
                <span>Nearest ambulance is located and dispatched</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-primary-600 text-white text-xs font-bold flex-shrink-0">
                  3
                </span>
                <span>You receive real-time updates on ambulance location</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-primary-600 text-white text-xs font-bold flex-shrink-0">
                  4
                </span>
                <span>Ambulance arrives and professional care begins</span>
              </li>
            </ol>
          </div>
        </Card>
      </div>
    </div>
  );
}
