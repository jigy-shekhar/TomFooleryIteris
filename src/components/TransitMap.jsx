import { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import './TransitMap.css';

// Fix for default marker icons in React-Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

// Custom train icon
const trainIcon = new L.Icon({
  iconUrl: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTEyIDJMMTMuMDkgOC4yNkwyMCA5TDEzLjA5IDE1Ljc0TDEyIDIyTDEwLjkxIDE1Ljc0TDQgOUwxMC45MSA4LjI2TDEyIDJaIiBmaWxsPSIjNGE5MGUyIi8+Cjwvc3ZnPgo=',
  iconSize: [24, 24],
  iconAnchor: [12, 12],
  popupAnchor: [0, -12],
});

// Component to animate a single marker
function AnimatedMarker({ initialPosition, id }) {
  const [position, setPosition] = useState(initialPosition);
  const map = useMap();

  useEffect(() => {
    let animationFrame;
    let currentPosition = [...initialPosition];
    const speed = 0.0001; // Movement speed
    const directions = [
      [speed, 0],
      [-speed, speed],
      [speed, -speed],
      [-speed, -speed],
    ];
    const direction = directions[id % directions.length];

    const animate = () => {
      currentPosition[0] += direction[0];
      currentPosition[1] += direction[1];
      
      // Keep within reasonable bounds (Heilbronn area)
      if (currentPosition[0] > 49.16 || currentPosition[0] < 49.12) {
        direction[0] *= -1;
      }
      if (currentPosition[1] > 9.23 || currentPosition[1] < 9.19) {
        direction[1] *= -1;
      }
      
      setPosition([...currentPosition]);
      animationFrame = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame);
      }
    };
  }, [initialPosition, id]);

  return (
    <Marker position={position} icon={trainIcon}>
      <Popup>Train {id}</Popup>
    </Marker>
  );
}

function TransitMap() {
  // Heilbronn, Germany coordinates
  const heilbronnCenter = [49.1427, 9.2109];

  return (
    <div className="transit-map-container">
      <MapContainer
        center={heilbronnCenter}
        zoom={14}
        style={{ height: '100%', width: '100%' }}
        zoomControl={true}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
      </MapContainer>
    </div>
  );
}

export default TransitMap;

