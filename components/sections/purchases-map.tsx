"use client";

import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { MapContainer, Marker, TileLayer, Tooltip } from "react-leaflet";
import { purchases } from "@/lib/purchases";

// Our own pin (no default image assets): a green dot with a white ring.
const pin = L.divIcon({
  className: "",
  html: '<span style="display:block;width:18px;height:18px;border-radius:50%;background:#0a6b50;border:3px solid #fff;box-shadow:0 0 0 1px rgb(18 26 23/.25)"></span>',
  iconSize: [18, 18],
  iconAnchor: [9, 9],
});

export default function PurchasesMap({ labels }: { labels: Record<string, string> }) {
  return (
    <MapContainer
      bounds={[
        [49.6, 6.0],
        [52.9, 10.4],
      ]}
      scrollWheelZoom={false}
      attributionControl
      className="purchases-map size-full"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {purchases.map((p) => (
        <Marker key={p.id} position={[p.lat, p.lng]} icon={pin} alt={labels[p.id]}>
          <Tooltip direction="top" offset={[0, -10]}>
            {labels[p.id]}
          </Tooltip>
        </Marker>
      ))}
    </MapContainer>
  );
}
