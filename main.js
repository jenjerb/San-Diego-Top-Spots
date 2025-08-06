let topSpots = [];
$(document).ready(function( ){
  $.getJSON('data.json', function(data) {
    $.each(data, function(key, value){
        let location = value.location; //"location": [32.70922, -117.17007]
        let lat = location[0];
        let long = location[1];
    let topSpots = '<tr>' + key + '<td>' + value.name + '</td><td>'
    + value.description + '</td><td>' + '<a href="https://www.google.com/maps?q=' + lat + ',' + long + '"><button style="background-color: lightblue";>Open in Google Maps</button></a>'
    + '</td></tr>';
    $('#topspots tbody').append(topSpots);
    })
  })
})