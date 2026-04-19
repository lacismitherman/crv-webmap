// Basemaps

var osm = L.tileLayer(
'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
{
attribution: '&copy; OpenStreetMap contributors'
}
);

var satellite = L.tileLayer(
'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
{
attribution: 'Tiles © Esri'
}
);

var map = L.map('map', {
center: [34.2835, -85.6265],
zoom: 14,
layers: [osm]
});

var baseMaps = {
"OpenStreetMap": osm,
"Satellite": satellite
};

var layerControl = L.control.layers(baseMaps, null, { collapsed: true }).addTo(map);



/* =========================
   Trail Symbology
========================= */

function getTrailColor(name) {

switch(name) {

case "Park Dirt Road": return "black";
case "Silver Trail": return "gray";
case "Climbers Trail": return "red";
case "Climbers Trail 2": return "pink";
case "Orange Forest Trail": return "orange";
case "Blue Trail": return "blue";
case "Green Forest Trail": return "green";

default: return "black";

}

}



/* =========================
   Points Symbology
========================= */

function getPointColor(type) {

switch(type) {

case "Pavillion": return "brown";
case "Bathhouse": return "blue";
case "Playground": return "orange";
case "Camp Store": return "purple";
case "Observation Deck": return "green";
case "Picnic Area": return "gold";
case "Camping Area": return "darkgreen";
case "Parking Area": return "black";
case "RV Campsite": return "gray";

default: return "red";

}

}



/* =========================
   Load Trails Layer
========================= */

var trailsLayer;

fetch("data/CRVtrails.geojson")
.then(response => response.json())
.then(data => {

trailsLayer = L.geoJSON(data, {

style: function(feature) {

return {
color: getTrailColor(feature.properties.name),
weight: 4
};

},

onEachFeature: function(feature, layer) {

layer.bindPopup(
"Trail: " + feature.properties.name
);

}

}).addTo(map);

// Center map on trails

map.fitBounds(trailsLayer.getBounds());

})

.catch(function(error){
console.log("Trail GeoJSON error:", error);
});



/* =========================
   Load Points Layer
========================= */

var pointsLayer;

fetch("data/CRVpoints.geojson")
.then(response => response.json())
.then(data => {

pointsLayer = L.geoJSON(data, {

pointToLayer: function(feature, latlng) {

return L.circleMarker(latlng, {

radius: 8,
fillColor: getPointColor(feature.properties.Type),
color: "white",
weight: 1.5,
fillOpacity: 1,
riseOnHover: true

});

},

onEachFeature: function(feature, layer) {

var popupContent =
"<b>" + feature.properties.Type + "</b>";

if (feature.properties.Notes) {

popupContent += "<br>" + feature.properties.Notes;

}

layer.bindPopup(popupContent);

}

}).addTo(map);

})

.catch(function(error){
console.log("Points GeoJSON error:", error);
});



/* =========================
   User Location Marker
========================= */

map.locate({setView:false});

map.on('locationfound', function(e){

L.circleMarker(e.latlng, {
radius: 6
})
.addTo(map)
.bindPopup("You are here");

});



/* =========================
   Legend
========================= */

var legend = L.control({position: "topright"});

legend.onAdd = function(map) {

var div = L.DomUtil.create("div", "legend");

var trails = [

"Park Dirt Road",
"Silver Trail",
"Climbers Trail",
"Climbers Trail 2",
"Orange Forest Trail",
"Blue Trail",
"Green Forest Trail"

];

div.innerHTML += "<h4>Trail Legend</h4>";

trails.forEach(function(trail){

div.innerHTML +=
'<i style="background:' + getTrailColor(trail) + '"></i> ' +
trail + '<br>';

});


div.innerHTML += "<hr><b>Park Amenities</b><br>";

div.innerHTML +=
'<i style="background:brown"></i> Pavillion<br>' +
'<i style="background:blue"></i> Bathhouse<br>' +
'<i style="background:orange"></i> Playground<br>' +
'<i style="background:purple"></i> Camp Store<br>' +
'<i style="background:green"></i> Observation Deck<br>' +
'<i style="background:gold"></i> Picnic Area<br>' +
'<i style="background:darkgreen"></i> Camping Area<br>' +
'<i style="background:black"></i> Parking Area<br>' +
'<i style="background:gray"></i> RV Campsite<br>';

return div;

};

legend.addTo(map);
