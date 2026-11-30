(function () {
  var C = window.INV.CONFIG;
  function text(id, value) {
    var el = document.getElementById(id);
    if (el) el.textContent = value;
  }
  text("name", C.name);
  text("when", C.whenText);
  text("where", C.where);
  text("whereMap", C.where);

  var frame = document.querySelector(".map-frame iframe");
  if (frame) frame.src = "https://www.google.com/maps?q=" + C.lat + "," + C.lng + "&z=16&output=embed";
  var mapLink = document.getElementById("map");
  if (mapLink) mapLink.href = C.mapsUrl;

  var kml = '<?xml version="1.0" encoding="UTF-8"?><kml xmlns="http://www.opengis.net/kml/2.2"><Document><Placemark><name>' + C.title + '</name><Point><coordinates>' + C.lng + ',' + C.lat + ',0</coordinates></Point></Placemark></Document></kml>';
  var download = document.getElementById("downloadMap");
  if (download) download.addEventListener("click", function () {
    var url = URL.createObjectURL(new Blob([kml], { type: "application/vnd.google-earth.kml+xml" }));
    var a = document.createElement("a");
    a.href = url;
    a.download = "ubicacion.kml";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  });
})();
