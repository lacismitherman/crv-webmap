
//Basemaps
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



// trail colors

function getTrailColor(name) {

switch(name) {

case "Park Dirt Road":
return "black";

case "Silver Trail":
return "gray";

case "Climbers Trail":
return "red";

case "Climbers Trail 2":
return "pink";

case "Orange Forest Trail":
return "orange";

case "Blue Trail":
return "blue";

case "Green Forest Trail":
return "green";

default:
return "black";

}

}


// Load Trails

fetch("data/CRVtrails.geojson")
.then(response => response.json())
.then(data => {

var trailsLayer = L.geoJSON(data, {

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


// center map on trails

map.fitBounds(trailsLayer.getBounds());

})
.catch(function(error){
console.log("GeoJSON error:", error);
});


// Show user location WITHOUT recentering map

map.locate({setView:false});

map.on('locationfound', function(e){

L.circleMarker(e.latlng, {
radius: 6
})
.addTo(map)
.bindPopup("You are here");


});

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

return div;

};

legend.addTo(map);