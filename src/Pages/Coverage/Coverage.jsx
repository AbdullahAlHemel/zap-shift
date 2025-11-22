import React, { useRef, useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

/* Fix default icon (prevents broken marker images in many bundlers) */
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png",
});

/* 64 districts of Bangladesh */

const districts = [
  /* Dhaka Division (13) */
  { name: "Dhaka", lat: 23.8103, lng: 90.4125 },
  { name: "Faridpur", lat: 23.6070, lng: 89.8393 },
  { name: "Gazipur", lat: 24.0106, lng: 90.4263 },
  { name: "Gopalganj", lat: 23.0056, lng: 89.8276 },
  { name: "Kishoreganj", lat: 24.4306, lng: 90.7760 },
  { name: "Madaripur", lat: 23.1740, lng: 90.2333 },
  { name: "Manikganj", lat: 23.8604, lng: 90.0121 },
  { name: "Munshiganj", lat: 23.5486, lng: 90.4987 },
  { name: "Narayanganj", lat: 23.6230, lng: 90.5000 },
  { name: "Narsingdi", lat: 24.1366, lng: 90.7110 },
  { name: "Rajbari", lat: 23.7457, lng: 89.7773 },
  { name: "Shariatpur", lat: 23.2500, lng: 90.4667 },
  { name: "Tangail", lat: 24.2510, lng: 89.9167 },

  /* Chattogram (Chittagong) Division (11) */
  { name: "Chattogram", lat: 22.3569, lng: 91.7832 },
  { name: "Comilla (Cumilla)", lat: 23.4600, lng: 91.1809 },
  { name: "Brahmanbaria", lat: 23.9600, lng: 91.0167 },
  { name: "Chandpur", lat: 23.2333, lng: 90.6667 },
  { name: "Noakhali", lat: 22.8167, lng: 91.1000 },
  { name: "Feni", lat: 23.0150, lng: 91.3936 },
  { name: "Lakshmipur", lat: 22.9500, lng: 90.8500 },
  { name: "Cox's Bazar", lat: 21.4272, lng: 92.0058 },
  { name: "Khagrachhari", lat: 23.1199, lng: 91.9997 },
  { name: "Rangamati", lat: 22.6133, lng: 92.2186 },
  { name: "Bandarban", lat: 21.8000, lng: 92.2167 },

  /* Rajshahi Division (8) */
  { name: "Rajshahi", lat: 24.3745, lng: 88.6042 },
  { name: "Pabna", lat: 24.0060, lng: 89.2383 },
  { name: "Natore", lat: 24.4100, lng: 89.0000 },
  { name: "Naogaon", lat: 24.8167, lng: 88.9500 },
  { name: "Bogra (Bogura)", lat: 24.8500, lng: 89.3667 },
  { name: "Sirajganj", lat: 24.4500, lng: 89.7000 },
  { name: "Chapai Nawabganj", lat: 24.7100, lng: 88.3700 },
  { name: "Joypurhat", lat: 25.0950, lng: 89.0397 },

  /* Khulna Division (10) */
  { name: "Khulna", lat: 22.8456, lng: 89.5403 },
  { name: "Jessore (Jashore)", lat: 23.1700, lng: 89.2000 },
  { name: "Jhenaidah", lat: 23.5417, lng: 89.1500 },
  { name: "Kushtia", lat: 23.9000, lng: 89.1200 },
  { name: "Magura", lat: 23.4850, lng: 89.4199 },
  { name: "Meherpur", lat: 23.8167, lng: 88.6333 },
  { name: "Narail", lat: 23.1700, lng: 89.5000 },
  { name: "Bagerhat", lat: 22.6600, lng: 89.7900 },
  { name: "Satkhira", lat: 22.7070, lng: 89.0720 },
  { name: "Chuadanga", lat: 23.6400, lng: 88.8500 },

  /* Barishal (Barisal) Division (6) */
  { name: "Barishal (Barisal)", lat: 22.7010, lng: 90.3535 },
  { name: "Bhola", lat: 22.6833, lng: 90.6500 },
  { name: "Patuakhali", lat: 22.3500, lng: 90.3333 },
  { name: "Barguna", lat: 22.1833, lng: 90.0167 },
  { name: "Jhalokati", lat: 22.6167, lng: 90.2167 },
  { name: "Pirojpur", lat: 22.5667, lng: 89.9667 },

  /* Sylhet Division (4) */
  { name: "Sylhet", lat: 24.8949, lng: 91.8687 },
  { name: "Moulvibazar", lat: 24.4880, lng: 91.7777 },
  { name: "Habiganj", lat: 24.3729, lng: 91.4167 },
  { name: "Sunamganj", lat: 24.9333, lng: 91.2500 },

  /* Rangpur Division (8) */
  { name: "Rangpur", lat: 25.7439, lng: 89.2752 },
  { name: "Dinajpur", lat: 25.6333, lng: 88.6333 },
  { name: "Gaibandha", lat: 25.3333, lng: 89.5667 },
  { name: "Kurigram", lat: 25.8000, lng: 89.6167 },
  { name: "Lalmonirhat", lat: 25.9333, lng: 89.2500 },
  { name: "Nilphamari", lat: 25.9410, lng: 88.8469 },
  { name: "Panchagarh", lat: 26.3333, lng: 88.5500 },
  { name: "Thakurgaon", lat: 25.8667, lng: 88.6333 },

  /* Mymensingh Division (4) */
  { name: "Mymensingh", lat: 24.7471, lng: 90.4203 },
  { name: "Jamalpur", lat: 24.9370, lng: 89.9377 },
  { name: "Netrokona", lat: 24.8798, lng: 90.7337 },
  { name: "Sherpur", lat: 25.0167, lng: 90.0167 },
];

function FitBounds({ points }) {
  const map = useMap();
  useEffect(() => {
    if (!points || points.length === 0) return;
    const bounds = L.latLngBounds(points.map(p => [p.lat, p.lng]));
    map.fitBounds(bounds, { padding: [40, 40] });
  }, [map, points]);
  return null;
}

export default function Coverage() {
  const pointsRef = useRef(districts);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-center mb-4">
        We are available in 64 districts
      </h1>

      {/* Simple search box placeholder (we can wire it later) */}
      <div className="flex justify-center mb-6">
        <input
          type="text"
          placeholder="Search district (coming soon)..."
          className="border rounded-lg px-4 py-2 w-80 shadow"
          disabled
        />
      </div>

      <div className="h-[650px] w-full rounded-lg overflow-hidden shadow">
        <MapContainer
          center={[23.8, 90.3]}
          zoom={7}
          style={{ height: "100%", width: "100%" }}
          scrollWheelZoom={false}
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution="© OpenStreetMap contributors"
          />

          {/* Fit to the bounds of all district markers */}
          <FitBounds points={pointsRef.current} />

          {/* render markers */}
          {pointsRef.current.map((d, idx) => (
            <Marker key={idx} position={[d.lat, d.lng]}>
              <Popup>
                <strong>{d.name}</strong>
                <div style={{ fontSize: 12 }}>{d.lat.toFixed(4)}, {d.lng.toFixed(4)}</div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
    </div>
  );
}
