
//LOCALIZAÇÃO TEMPERATURA E MAPA



function getTemperature() {
    loading.style.display = "block"


    navigator.geolocation.getCurrentPosition((position) => {
        latitude = position.coords.latitude
        longitude = position.coords.longitude
        console.log(latitude)
        console.log(longitude)




        fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${-13.3542296/*latitude*/}&lon=${-55.0742764/*longitude*/}`)
            .then(resposta => resposta.json())
            .then(dados => {

                console.log(dados.address)
                cidade =
                    dados.address.town ||
                    dados.address.city ||
                    dados.address.municipality ||
                    dados.address.country

                estado = dados.address.state

                fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code`)

                    .then(resposta => resposta.json())
                    .then(dados => {
                        console.log(dados.current)
                        dadosWeather = dados.current.weather_code
                        temperatureNet = dados.current.temperature_2m

                        if (dadosWeather == 0) {
                            cloudImage = "../img/sun.png"
                            phraseImg = "Ensolarado"
                        } else if (dadosWeather >= 1 && dadosWeather <= 3) {
                            cloudImage = "../img/sunCloud.png"
                            phraseImg = "Sol entre nuvens"

                        } else if (dadosWeather >= 51 && dadosWeather <= 57) {
                            cloudImage = "../img/rain.png"
                            phraseImg = "Chuva leve"


                        } else if (dadosWeather >= 95) {
                            cloudImage = "../img/thunder.png"
                            phraseImg = "Chuva forte"

                        }
                        loading.style.display = "none"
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
                    `
                    })
            })
    })

}

// INTERAÇÕES DE TELA



function loadTheme() {
    darkTheme = JSON.parse(localStorage.getItem("theme"))
    if (darkTheme) {
        section.classList.add("dark")
        if (!screenPlot) {
            areaPlot.classList.remove("ligth")
            sideMenu.classList.remove("ligth")
            sideMenu.classList.add("side")
            menuAddPlot.classList.add("side")
            areaPlot.classList.add("side")
        }
    } else {
        section.classList.remove("dark")
        if (!screenPlot) {
            areaPlot.classList.add("ligth")
            sideMenu.classList.add("ligth")
            menuAddPlot.classList.add("ligth")
            menuAddPlot.classList.remove("side")
            areaPlot.classList.remove("side")
            sideMenu.classList.remove("side")
        }
    }


}

function theme() {
    darkTheme = !darkTheme
    if (darkTheme) {
        sideMenu.classList.add("side")
        menuAddPlot.classList.add("side")
        areaPlot.classList.add("side")
        section.classList.add("dark")
        section.classList.add("dark")
    } else {
        menuAddPlot.classList.remove("side")
        section.classList.remove("dark")
        areaPlot.classList.remove("side")
        sideMenu.classList.remove("side")
        sideMenu.classList.add("ligth")
        areaPlot.classList.add("ligth")


    }
    localStorage.setItem("theme", darkTheme)

}

function plotSideMenu() {
    window.location.href = "plots.html"
    screenPlot = true
    loadScreenPlots()
    loadTheme()
}

function backHome() {
    window.location.href = "dashboard.html"
}

function closeMenu() {
    if (!lookModal) {
        menuOn = !menuOn

        sideMenu.classList.toggle("open")
        content.classList.toggle("blur")
        areaPlot.classList.remove("ligth")
        // document.documentElement.requestFullscreen()
    }
}


//TALHÕES

function newPlot() {
    if (!menuOn) {
        lookModal = !lookModal
        menuAddPlot.classList.toggle("open")
        content.classList.toggle("blur")
        areaPlot.classList.remove("ligth")

        namePlot.focus()



    }
}

namePlot.addEventListener("keydown", (e) => {
    lookModalopened = namePlot

    if (e.key == "Backspace" && namePlot.value == "") {
        if (confirm("Deseja realmente sair?")) {
            lookModal = !lookModal
            menuAddPlot.classList.toggle("open")
            content.classList.toggle("blur")
        } else {
            namePlot.focus()
        }

    }

    if (e.key == "Enter") {
        if (namePlot.value != "") {

            haPlot.focus()
        } else {
            showAlert()
            notification.innerHTML = "Campo obrigatorio! [Talhão]"
        }
    }
    if (e.key == "Escape" && namePlot.value == "" && lookModal) {
        lookModal = !lookModal
        menuAddPlot.classList.toggle("open")
        content.classList.toggle("blur")
        namePlot.value = ""
        haPlot.value = ""
    }
})
haPlot.addEventListener("keydown", (e) => {
    lookModalopened = haPlot
    if (e.key == "Backspace" && haPlot.value == "") {
        namePlot.focus()
    }
    if (e.key == "Enter") {

        if (haPlot.value != "") {
            notification.innerHTML = "Salvo com sucesso!"
            lookModalopened = namePlot
            showAlert()
            saveNewPlot()
            namePlot.value = ""
            haPlot.value = ""
            namePlot.focus()
        } else {
            notification.innerHTML = "Campo obrigatório! [HECTARES]"
            showAlert()
        }
    }
})

function saveNewPlot() {

    const newPlot =
    {
        nome: namePlot.value,
        ha: haPlot.value
    }

    localPlot.push(newPlot)
    localStorage.setItem("plot", JSON.stringify(localPlot))
    loadScreenPlots()

}

function loadScreenPlots() {

    countPlot.innerHTML = localPlot.length
    let totalHa = 0
    tbodyTable.innerHTML = ""
    for (let i = 0; i < localPlot.length; i++) {
        totalHa += Number(localPlot[i].ha)

        newAppendTable(localPlot[i])
    }
    countArea.innerHTML = `<span>${totalHa.toFixed(2)}Ha</span>`
}

function newAppendTable(plot) {

    let tr = document.createElement("tr")
    let tdNome = document.createElement("td")
    tdNome.textContent = plot.nome
    console.log(tdNome)
    let tdArea = document.createElement("td")
    tdArea.textContent = plot.ha
    let tdRain = document.createElement("td")
    let tdAccum = document.createElement("td")
    let tdStatus = document.createElement("td")
    tr.appendChild(tdNome)
    tr.appendChild(tdArea)
    tr.appendChild(tdRain)
    tr.appendChild(tdAccum)
    tr.appendChild(tdStatus)
    tdNome.onclick = function () {
        if (modalPlotSettings.style.display == "none") {
            modalPlotSettings.style.display = "flex"
        }
        else {
            modalPlotSettings.style.display = "none"
        }
        namePlotSettings.innerHTML = plot.nome
    }
    tbodyTable.appendChild(tr)
}



//LINGUAGEM



function loadLang() {
    cLang = localStorage.getItem("lang")

    if (!cLang) {
        cLang = "pt"
    }
    console.log(cLang)
    changeLang()
}

function changeLang() {
    elements.forEach((el) => {
        var key = el.dataset.lang
        el.innerHTML = lang[cLang][key]
    })
}


function removeLocalS() {
    if (confirm("Deseja realmente excluir(Ação irreversível)")) {

        localStorage.removeItem("plot")
        localPlot = []
        updateScreen()
    }
}



function quitAccount() {
    if (confirm("Deseja realmente sair")) {
        localStorage.setItem("login", false)
        const userLocal = JSON.parse(localStorage.getItem("login"))
        localStorage.removeItem("userName")
        localStorage.removeItem("userLog")
        if (!userLocal && !paginaAtual.includes("index.html")) {

            setTimeout(() => {

                window.location.href = "index.html"

            }, 3000)
        }
    } else {
        closeMenu()
    }
}

function showAlert() {

    modalAlerts.classList.add("opened")
    setTimeout(() => {
        modalAlerts.classList.remove("opened")
        notification.innerHTML = ""
        lookModalopened.focus()
        lookModalopened = ""
    }, 3000)
}


function grattingName() {

    gratt.innerHTML = `Bem vindo, ${userLog[0].nome}`
}

function lookFarmRegister() {

    if (userLog[0].hasFarm == 0) {
        registerFarm.style.display = "flex"
        nameFarm.focus()
    }else{
            nameFarmupload()
    }


}

nameFarm.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        if (nameFarm.value != "") {
            let dataFarm = {
                name: nameFarm.value,
                userId: userLog[0].id,
            }
            fetch("/farms", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(dataFarm)
            })
                .then(resposta => resposta.json())
                .then(dados => {
                    if (!dados.success) {
                        alert("criado")
                        registerFarm.style.display = "none"
                          if (userLog[0].hasFarm == 0) {
                    userLog[0].hasFarm = 1
                    localStorage.setItem("userLog", JSON.stringify(userLog))
                    lookFarmRegister()
                }
                    } else {
                        alert("usuario possui fazenda")
                    }
                })
        }

    }
})


function nameFarmupload() {
    let infoUser = {
        user: userLog[0].id
    }

    fetch("/consult", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(infoUser)
    })

        .then(resposta => resposta.json())
        .then(dados => {
            if (dados.encontrado) {
                console.log(dados.nameFarm)
                nameFarmDisplay.forEach(span => {
                    span.textContent = dados.nameFarm
                })
            } else {
                console.log("erro")
            }
        })
}
function updateScreen() {
    loadLang()
    loadTheme()
    getTemperature()
    loadScreenPlots()
    grattingName()
    lookFarmRegister()

}
