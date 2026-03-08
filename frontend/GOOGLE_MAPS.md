Google Maps setup for Fillform

This project supports optional Google Maps location selection on the Fill Form page.

Steps to enable:

1. Install the client library (in `frontend`):

```bash
npm install @react-google-maps/api
```

2. Add your API key to a `.env` file in the `frontend` folder (CRA reads `REACT_APP_*` env vars):

```
REACT_APP_GOOGLE_MAPS_API_KEY=YOUR_API_KEY_HERE
```

3. (Optional) If you want improved reverse geocoding results, enable the Geocoding API for your key in Google Cloud Console.

4. Restart the dev server:

```bash
cd frontend
npm start
```

Behavior:
- When `REACT_APP_GOOGLE_MAPS_API_KEY` is present, the Fill Form page will load Google Maps.
- Clicking the map places a marker and fills `latitude` and `longitude` into the form.
- If Google Geocoding is available, it will also auto-fill the `location` address field; otherwise the existing OpenStreetMap (Nominatim) fallback remains.

Notes & security:
- Do not commit your API key to source control. Add `.env` to `.gitignore` if not already ignored.
- For production, restrict the API key to your domain and enable only required APIs (Maps JavaScript API, Geocoding API).
- If you prefer server-side geocoding, send coordinates to your backend and call the Geocoding API there to keep the key secret.
