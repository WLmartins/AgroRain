navigator.geolocation.getCurrentPosition((position) => {
    latitude = position.coords.latitude;
    longitude = position.coords.longitude;

    //alert(` lat${latitude} lon ${longitude}`)

    const map = L.map("map").setView(
        [-13.3542296, -55.0742764 /*latitude,longitude*/],
        13,
    );

    L.tileLayer(
        "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
        {
            maxZoom: 17,
            attribution: "&copy;OpenStreetMap",
        },
    ).addTo(map);
});

function getTemperature() {
    loading.style.display = "block";

    navigator.geolocation.getCurrentPosition((position) => {
        latitude = position.coords.latitude;
        longitude = position.coords.longitude;
        console.log(latitude);
        console.log(longitude);

        fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${-13.3542296 /*latitude*/}&lon=${-55.0742764 /*longitude*/}`,
        )
            .then((resposta) => resposta.json())
            .then((dados) => {
                console.log(dados.address);
                cidade =
                    dados.address.town ||
                    dados.address.city ||
                    dados.address.municipality ||
                    dados.address.country;

                estado = dados.address.state;

                fetch(
                    `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code`,
                )
                    .then((resposta) => resposta.json())
                    .then((dados) => {
                        console.log(dados.current);
                        dadosWeather = dados.current.weather_code;
                        temperatureNet = dados.current.temperature_2m;

                        if (dadosWeather == 0) {
                            cloudImage = "../img/sun.png";
                            phraseImg = "Ensolarado";
                        } else if (dadosWeather >= 1 && dadosWeather <= 3) {
                            cloudImage = "../img/sunCloud.png";
                            phraseImg = "Sol entre nuvens";
                        } else if (dadosWeather >= 51 && dadosWeather <= 57) {
                            cloudImage = "../img/rain.png";
                            phraseImg = "Chuva leve";
                        } else if (dadosWeather >= 95) {
                            cloudImage = "../img/thunder.png";
                            phraseImg = "Chuva forte";
                        }
                        loading.style.display = "none";
                        weatherImage.innerHTML = `
                    <div class="weatherInfo">
                    <img src="${cloudImage}">
                    <div>
                    <span>
                    ${cidade}-${estado}
                    </span>
                    <span> 
                    ${temperatureNet}°C
                    </span>
                    <br>
                    <div class="spnPhrase">
                    <span >
                    ${phraseImg}
                    </span>
                    </div>
                    </div>
                    </div>
                    `;
                    });
            });
    });
}

async function saveFecthPlot(newPlot){
    const resposta =   fetch("/plots", {
        method: "POST",
        headers: { "content-Type": "application/json" },
        body: JSON.stringify(newPlot),
    })

    return await resposta.json()
}


async function fetchFarm(dataFarm) {
    const resposta = await fetch("/farms", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(dataFarm),
    });
    return await resposta.json();
}

async function consultFarm(infoUser) {
    const resposta = await fetch("/consult", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(infoUser),
    });

    return await resposta.json();
}
