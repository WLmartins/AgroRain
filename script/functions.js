//TALHÕES

function newPlot() {
    if (!menuOn) {
        lookModal = !lookModal;
        menuAddPlot.classList.toggle("open");
        content.classList.toggle("blur");
        areaPlot.classList.remove("ligth");

        namePlot.focus();
    }
}

function saveNewPlot() {
    const online = navigator.onLine;

    if (online) {
        navigatorOn();
    } else {
        navigatorOff();
    }
}

async function navigatorOn() {
    const newPlot = {
        nome: namePlot.value,
        area: haPlot.value,
        user: userLog[0].id,
    };
  

    const dados =  await saveFecthPlot(newPlot)
       
            if (dados.cadastrado) {
                notification.innerHTML = "Salvo com sucesso!";
                lookModalopened = namePlot;
                showAlert();
                saveNewPlot();
                namePlot.value = "";
                haPlot.value = "";
                namePlot.focus();
            }
       
}

function navigatorOff() {
    localPlot.push(newPlot);
    localStorage.setItem("plot", JSON.stringify(localPlot));
    loadScreenPlots();
}

function loadScreenPlots() {
    countPlot.innerHTML = localPlot.length;
    let totalHa = 0;
    tbodyTable.innerHTML = "";
    for (let i = 0; i < localPlot.length; i++) {
        totalHa += Number(localPlot[i].ha);

        newAppendTable(localPlot[i]);
    }
    countArea.innerHTML = `<span>${totalHa.toFixed(2)}Ha</span>`;
}

function newAppendTable(plot) {
    let tr = document.createElement("tr");
    let tdNome = document.createElement("td");
    tdNome.textContent = plot.nome;
    console.log(tdNome);
    let tdArea = document.createElement("td");
    tdArea.textContent = plot.ha;
    let tdRain = document.createElement("td");
    let tdAccum = document.createElement("td");
    let tdStatus = document.createElement("td");
    tr.appendChild(tdNome);
    tr.appendChild(tdArea);
    tr.appendChild(tdRain);
    tr.appendChild(tdAccum);
    tr.appendChild(tdStatus);
    tdNome.onclick = function () {
        if (modalPlotSettings.style.display == "none") {
            modalPlotSettings.style.display = "flex";
        } else {
            modalPlotSettings.style.display = "none";
        }
        namePlotSettings.innerHTML = plot.nome;
    };
    tbodyTable.appendChild(tr);
}



function lookFarmRegister() {
    if (userLog[0].hasFarm == 0) {
        registerFarm.style.display = "flex";
        nameFarm.focus();
    } else {
        nameFarmupload();
    }
}



async function nameFarmupload() {
    let infoUser = {
        user: userLog[0].id,
    };
    const dados = await consultFarm(infoUser);
    if (dados.encontrado) {
        console.log(dados.nameFarm);
        nameFarmDisplay.forEach((span) => {
            span.textContent = dados.nameFarm;
        });
    } else {
        console.log("erro");
    }
}
function updateScreen() {
    loadLang();
    loadTheme();
    getTemperature();
    loadScreenPlots();
    grattingName();
    lookFarmRegister();
}
