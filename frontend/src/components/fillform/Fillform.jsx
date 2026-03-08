import React, { useEffect, useState, useRef, useCallback } from "react";
import { useForm } from "react-hook-form";
import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
// Note: we avoid importing '@react-google-maps/api' here to prevent build-time dependency.
// If you prefer using the package, install it with `npm install @react-google-maps/api` and restore the import.
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import ReactDOMServer from "react-dom/server";
import Nav from "../Navbar/Nav";
import Footer from "../footer/Footer";
import "./fill.css";
import { Icon } from "@iconify/react/dist/iconify.js";
import axios from "axios";

// Custom SVG Icon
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
  className: "custom-icon",
  html: `<div>${svgString}</div>`,
  iconSize: [24, 24],
  iconAnchor: [12, 24],
});

export default function Fillform() {
  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm();

  const [position, setPosition] = useState(null); // Start with null instead of default location
  const [manualPosition, setManualPosition] = useState(null);
  const [address, setAddress] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [fileName, setFileName] = useState("");
  const fileInputRef = useRef(null);
  const mapRef = useRef(null);

  // Fetch user's location
  useEffect(() => {
    if (!navigator.geolocation) {
      console.error("Geolocation is not supported by your browser");
      setIsLoading(false);
      return;
    }

    const fetchLocation = () => {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setPosition([pos.coords.latitude, pos.coords.longitude]);
          setIsLoading(false);
        },
        (err) => {
          console.error("Error getting location:", err);
          setIsLoading(false);
          // Don't set any position if geolocation fails
        }
      );
    };

    fetchLocation();
    const intervalId = setInterval(fetchLocation, 5000);
    return () => clearInterval(intervalId);
  }, []);

  // Update form values when position or address changes
  useEffect(() => {
    const currentPosition = manualPosition || position;
    if (currentPosition) {
      setValue("latitude", currentPosition[0]);
      setValue("longitude", currentPosition[1]);
    }
  }, [position, manualPosition, setValue]);

  useEffect(() => {
    if (address) setValue("location", address);
  }, [address, setValue]);

  const GOOGLE_MAPS_API_KEY = process.env.REACT_APP_GOOGLE_MAPS_API_KEY || null;

  const handleIconClick = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setFileName(file.name);
      setValue("photo", file);
    } else {
      setFileName("");
      setValue("photo", null);
    }
  };

  const onSubmit = async (data) => {
    const finalPosition = manualPosition || position;
    if (!finalPosition) {
      alert("Please allow location access or select a location on the map.");
      return;
    }

    const formData = new FormData();
    formData.append("email", data.email);
    formData.append("contact", data.contact);
    formData.append("emergencyType", data.emergencyType);
    formData.append("latitude", finalPosition[0]);
    formData.append("longitude", finalPosition[1]);

    if (data.photo) {
      formData.append("photo", data.photo);
    }

    try {
      const response = await axios.post(
        "http://localhost:5000/api/submit",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      if (response.status === 201) {
        alert("Submission successful");
        reset();
        setFileName("");
        setManualPosition(null);
        setPosition(null); // Reset to no position
        fileInputRef.current.value = "";
      }
    } catch (error) {
      console.error("Submission failed:", error);
    }
  };

  const LocationMarker = () => {
    useMapEvents({
      click(e) {
        const lat = e.latlng.lat;
        const lng = e.latlng.lng;
        setManualPosition([lat, lng]);
        // reverse geocode via Nominatim for address (lightweight demo)
        fetch(
          `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}`
        )
          .then((r) => r.json())
          .then((data) => {
            if (data && data.display_name) setAddress(data.display_name);
          })
          .catch(() => {});
      },
    });

    return (manualPosition || position) ? (
      <Marker position={manualPosition || position} icon={customIcon} />
    ) : null;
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

    return <div ref={mapDivRef} style={{ height: "100%", minHeight: 360, width: "100%" }} />;
  };

  return (
    <div>
      <Nav />
      <div className="form-main">
        <form onSubmit={handleSubmit(onSubmit)} className="form-container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Left: form fields */}
            <div className="space-y-4">
              <div className="form-groups">
                <label htmlFor="email">Email</label>
                <input
                  placeholder="Enter your email"
                  type="email"
                  id="email"
                  {...register("email", { required: "Email is required" })}
                />
                {errors.email && (
                  <span className="error">{errors.email.message}</span>
                )}
              </div>

              <div className="form-groups">
                <label htmlFor="contact">Contact Number/Whatsapp Number</label>
                <input
                  placeholder="Enter your number"
                  id="contact"
                  {...register("contact", {
                    required: "Contact number is required",
                  })}
                />
                {errors.contact && (
                  <span className="error">{errors.contact.message}</span>
                )}
              </div>

              <div className="form-groups">
                <label htmlFor="emergencyType">Emergency Type</label>
                <input
                  placeholder="Enter emergency type"
                  type="text"
                  id="emergencyType"
                  {...register("emergencyType", {
                    required: "Emergency type is required",
                  })}
                />
                {errors.emergencyType && (
                  <span className="error">{errors.emergencyType.message}</span>
                )}
              </div>

              <div className="form-groups">
                <label htmlFor="location">Selected Location (click on map)</label>
                <input
                  placeholder="Selected location"
                  id="location"
                  {...register("location")}
                  value={address}
                  readOnly
                />
              </div>

              <div className="form-groups">
                <div className="selectiamgehere" onClick={handleIconClick}>
                  <Icon
                    icon="mage:image-upload"
                    width="50"
                    height="50"
                    color="red"
                    style={{ cursor: "pointer" }}
                  />
                </div>
                <input
                  type="file"
                  id="photo"
                  {...register("photo", { required: "Photo is required" })}
                  ref={fileInputRef}
                  style={{ display: "none" }}
                  onChange={handleFileChange}
                />
                {fileName && <p className="file-name">{fileName}</p>}
                {errors.photo && (
                  <span className="error">{errors.photo.message}</span>
                )}
              </div>

              <div className="flex items-center gap-4">
                <div className="text-sm text-gray-600">Latitude: {manualPosition ? manualPosition[0].toFixed(6) : position ? position[0].toFixed(6) : '—'}</div>
                <div className="text-sm text-gray-600">Longitude: {manualPosition ? manualPosition[1].toFixed(6) : position ? position[1].toFixed(6) : '—'}</div>
              </div>

              <div>
                <button type="submit" className="submit-button-from">
                  Submit
                </button>
              </div>

              <input type="hidden" {...register("latitude")} />
              <input type="hidden" {...register("longitude")} />
            </div>

            {/* Right: interactive map */}
            <div className="rounded-xl overflow-hidden shadow-md">
              {isLoading ? (
                <div className="p-6">Detecting your location...</div>
              ) : GOOGLE_MAPS_API_KEY ? (
                <GoogleLocationPicker />
              ) : (
                <MapContainer
                  center={manualPosition || position || [20, 0]}
                  zoom={manualPosition || position ? 13 : 2}
                  style={{ height: "100%", minHeight: 360, width: "100%" }}>
                  <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                  <LocationMarker />
                </MapContainer>
              )}
            </div>
          </div>
        </form>
      </div>
      <Footer />
    </div>
  );
}