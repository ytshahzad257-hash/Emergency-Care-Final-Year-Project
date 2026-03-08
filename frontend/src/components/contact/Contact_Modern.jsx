import React, { useState, useCallback } from 'react';
import { useForm } from 'react-hook-form';
import { Icon } from '@iconify/react';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix default icon paths for many bundlers
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: require('leaflet/dist/images/marker-icon-2x.png'),
  iconUrl: require('leaflet/dist/images/marker-icon.png'),
  shadowUrl: require('leaflet/dist/images/marker-shadow.png'),
});

function LocationSelector({ position, setPosition, setAddress }) {
  useMapEvents({
    click(e) {
      const { lat, lng } = e.latlng;
      setPosition([lat, lng]);
      // reverse geocode using Nominatim (open) - lightweight demo
      fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}`)
        .then((r) => r.json())
        .then((data) => {
          if (data && data.display_name) setAddress(data.display_name);
        })
        .catch(() => {});
    },
  });
  return null;
}

export default function ContactModern() {
  const { register, handleSubmit, setValue } = useForm();
  const [position, setPosition] = useState(null);
  const [address, setAddress] = useState('');

  const onSubmit = (data) => {
    const payload = { ...data, latitude: position?.[0], longitude: position?.[1], address };
    // TODO: send payload to backend /api/contact
    console.log('Contact submit', payload);
    alert('Message sent (demo)');
  };

  // sync address to form field when reverse geocode completes
  const setAddressAndForm = useCallback((addr) => {
    setAddress(addr);
    setValue('location', addr);
  }, [setValue]);

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          {/* Contact Form */}
          <div className="bg-white p-6 md:p-8 rounded-xl shadow-md">
            <h2 className="text-2xl font-bold mb-2">Contact Us</h2>
            <p className="text-sm text-gray-500 mb-6">We're here to help — send us a message and pick your location on the map.</p>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <label className="text-sm font-medium">Name</label>
                <input {...register('name')} className="w-full mt-2 p-3 border rounded-lg" />
              </div>
              <div>
                <label className="text-sm font-medium">Email</label>
                <input type="email" {...register('email')} className="w-full mt-2 p-3 border rounded-lg" />
              </div>
              <div>
                <label className="text-sm font-medium">Message</label>
                <textarea {...register('message')} rows={5} className="w-full mt-2 p-3 border rounded-lg" />
              </div>

              <div>
                <label className="text-sm font-medium">Selected Location</label>
                <input readOnly {...register('location')} value={address} placeholder="Click on the map to select location" className="w-full mt-2 p-3 border rounded-lg bg-gray-50" />
                <div className="flex gap-2 mt-2 text-sm text-gray-500">
                  <span>Latitude: {position ? position[0].toFixed(6) : '—'}</span>
                  <span>Longitude: {position ? position[1].toFixed(6) : '—'}</span>
                </div>
              </div>

              <div className="pt-2">
                <button type="submit" className="px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition">Send Message</button>
              </div>
            </form>
          </div>

          {/* Interactive Map */}
          <div className="rounded-xl overflow-hidden shadow-md">
            <MapContainer center={[40.758, -73.9855]} zoom={13} className="w-full h-96 md:h-full">
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              <LocationSelector position={position} setPosition={(p) => { setPosition(p); }} setAddress={setAddressAndForm} />
              {position && <Marker position={position} />}
            </MapContainer>
          </div>
        </div>
      </div>
    </section>
  );
}
