/**
 * @file serviceareas.js
 * @description This file sets up the service area map and reason boxes for the "Service Areas" section of the page.
 */

// Service areas with coordinates
const serviceAreas = [
  { name: "Greenville", lat: 34.8526, lng: -82.3940 },
  { name: "Simpsonville", lat: 34.7405, lng: -82.2534 },
  { name: "Fountain Inn", lat: 34.7190, lng: -82.2098 },
  { name: "Mauldin", lat: 34.8231, lng: -82.3700 },
  { name: "Greer", lat: 34.9808, lng: -82.2185 },
  { name: "Travelers Rest", lat: 34.9208, lng: -82.4500 },
];

// Initialize map
function initServiceMap() {
  const mapElement = document.getElementById("service-map");
  if (!mapElement) return;

  // Create map centered on Greenville
  const map = L.map("service-map").setView([34.8526, -82.3940], 11);

  // Add tile layer
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    maxZoom: 19,
  }).addTo(map);

  // Add markers for each service area
  serviceAreas.forEach((area) => {
    const marker = L.marker([area.lat, area.lng]).addTo(map);
    marker.bindPopup(`<strong>${area.name}</strong><br>Service Area`);
  });
}

// Wait for Leaflet to load, then initialize map
if (window.L) {
  initServiceMap();
} else {
  // If Leaflet hasn't loaded yet, wait for it
  const script = document.createElement("script");
  script.src = "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js";
  script.onload = initServiceMap;
  document.head.appendChild(script);
}