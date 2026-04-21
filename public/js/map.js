document.addEventListener("DOMContentLoaded", () => {
  if (!coordinates || coordinates.length < 2) {
    console.log("No coordinates");
    return;
  }

  const lng = coordinates[0];
  const lat = coordinates[1];

  const map = L.map("map").setView([lat, lng], 10);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "© OpenStreetMap contributors",
  }).addTo(map);

  setTimeout(() => {
    map.invalidateSize();
  }, 300);

  L.marker([lat, lng])
    .addTo(map)
    .bindPopup("Location")
    .openPopup();
});




