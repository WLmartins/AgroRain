
   navigator.geolocation.getCurrentPosition((position) => {
        latitude = position.coords.latitude
        longitude = position.coords.longitude

   //alert(` lat${latitude} lon ${longitude}`)

const map =L.map('map').setView ([-13.3542296,-55.0742764/*latitude,longitude*/],13)

L.tileLayer(
    'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    {
        maxZoom:17,
        attribution:'&copy;OpenStreetMap'
    }
).addTo(map)

})

