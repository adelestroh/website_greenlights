const radio = document.getElementById("radio");
const playIcon = document.querySelector(".play-icon");
const liveBar = document.querySelector(".live-bar");
const liveText = document.getElementById("liveText");

function toggleRadio() {

  if (radio.paused) {
    radio.play();
    playIcon.innerText = "❚❚"; // pause icon
  } else {
    radio.pause();
    playIcon.innerText = "▶"; // play icon
  }

}


// Check Icecast status every 10 seconds
function checkStream() {

  fetch("https://pub.sandberg.nl/live")
    .then(res => res.json())
    .then(data => {

      if (data.icestats.source) {

        liveText.innerText =
          "LIVE";

        liveBar.classList.add("LIVE");

      } else {

        liveText.innerText =
          "OFFLINE ";

        liveBar.classList.remove("LIVE");

      }

    })
    .catch(() => {

      liveText.innerText =
        "OFFLINE";

      liveBar.classList.remove("LIVE");

    });

}

checkStream();
setInterval(checkStream, 10000);

const map = L.map('map').setView([52.3417, 4.8738], 15);

L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '&copy; OpenStreetMap'
}).addTo(map);

const marker = L.marker([52.3417, 4.8738]).addTo(map);

function shareLocation() {

  navigator.geolocation.getCurrentPosition(position => {

    const lat = position.coords.latitude;
    const lon = position.coords.longitude;

    map.setView([lat, lon], 15);

    L.marker([lat, lon]).addTo(map)
      .bindPopup("Live Location")
      .openPopup();

  });

}

const audio = document.getElementById("audioFile");
const playLeft = document.getElementById("playLeft");

playLeft.addEventListener("click", function () {
  if (audio.paused) {
    audio.loop = true;       // enable looping
    audio.play();
    playLeft.innerText = "❚❚"; // pause icon
  } else {
    audio.pause();
    audio.loop = false;      // stop looping
    playLeft.innerText = "▶";  // play icon
  }
});



