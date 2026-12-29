(function () {
  const mapEl = document.getElementById("world-map");
  if (!mapEl || typeof L === "undefined") return;

  const map = L.map("world-map", { scrollWheelZoom: false }).setView([20, 45], 2);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenStreetMap contributors",
    maxZoom: 18
  }).addTo(map);

  const regions = [
    { coords: [22.9734, 78.6569], title: "India (Primary Service Region)", desc: "Remote software, web & SEO service coverage across India.<br>Email: 36codehub@gmail.com" },
    { coords: [25.2048, 55.2708], title: "Middle East Coverage", desc: "Remote web & custom software inquiries accepted." },
    { coords: [51.5072, -0.1276], title: "Europe / UK Coverage", desc: "Remote IT & UI/UX development services available." },
    { coords: [37.0902, -95.7129], title: "North America Coverage", desc: "Remote web application & automation support." },
    { coords: [1.3521, 103.8198], title: "Asia-Pacific Coverage", desc: "Remote software & e-commerce solutions." }
  ];

  regions.forEach((r, i) => {
    const marker = L.circleMarker(r.coords, {
      radius: i === 0 ? 10 : 7,
      color: "#00D4FF",
      fillColor: i === 0 ? "#00D4FF" : "#0B1F36",
      fillOpacity: 0.85,
      weight: 2
    }).addTo(map);
    marker.bindPopup(`<strong>${r.title}</strong><br><small>${r.desc}</small>`);
  });
})();
