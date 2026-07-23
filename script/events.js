
//EVENTO DE ATUALIZAÇÃO DE TELA

document.addEventListener("DOMContentLoaded", () => {
    if(userLocal.length==0){
        localStorage.setItem("login", false)
    }
    console.log(userLocal)
    if(!userLocal && !paginaAtual.includes("html/index.html")){
        
        setTimeout(()=>{
            
            window.location.href="html/index.html"
            
        },3000)
    }else{
        updateScreen()
    }
})

//EVENTO DE INTERAÇÃO E ATALHOS

window.addEventListener("keydown", (e) => {
    if (e.altKey && e.key=="f") {
        document.documentElement.requestFullscreen()
        console.log("full")
    }
    if (e.altKey && e.key == "m") {
        closeMenu()
    }
    if (e.altKey && e.key == "n") {
        newPlot()
    }
    if (e.altKey && e.key == "t") {
        theme()
    }
    if (e.key == "Escape") {
        modalPlotSettings.style.display = "none"
    }
    if (e.key == "p") {
        grattingName()
    }
})

//EVENTO DE SELEÇÃO DE LINGUAGEM

language.addEventListener("change", () => {
    cLang = language.value
    localStorage.setItem("lang", cLang)
    changeLang()
})

//EVENTO DE COMANDOS DE PROMPT DA ADIÇÃO DE TALHÕES 

namePlot.addEventListener("keydown", (e) => {
    lookModalopened = namePlot;

    if (e.key == "Backspace" && namePlot.value == "") {
        if (confirm("Deseja realmente sair?")) {
            lookModal = !lookModal;
            menuAddPlot.classList.toggle("open");
            content.classList.toggle("blur");
        } else {
            namePlot.focus();
        }
    }

    if (e.key == "Enter") {
        if (namePlot.value != "") {
            haPlot.focus();
        } else {
            showAlert();
            notification.innerHTML = "Campo obrigatorio! [Talhão]";
        }
    }
    if (e.key == "Escape" && namePlot.value == "" && lookModal) {
        lookModal = !lookModal;
        menuAddPlot.classList.toggle("open");
        content.classList.toggle("blur");
        namePlot.value = "";
        haPlot.value = "";
    }
});
haPlot.addEventListener("keydown", (e) => {
    lookModalopened = haPlot;
    if (e.key == "Backspace" && haPlot.value == "") {
        namePlot.focus();
    }
    if (e.key == "Enter") {
        if (haPlot.value != "") {
            saveNewPlot();
        } else {
            notification.innerHTML = "Campo obrigatório! [HECTARES]";
            showAlert();
        }
    }
});

//EVENTO DE PROMPT DE REGISTRO DA FAZENDA

nameFarm.addEventListener("keydown", async (e) => {
    if (e.key === "Enter") {
        if (nameFarm.value != "") {
            let dataFarm = {
                name: nameFarm.value,
                userId: userLog[0].id,
            };
            const dados = await fetchFarm(dataFarm);

            if (!dados.success) {
                alert("criado");
                registerFarm.style.display = "none";
                if (userLog[0].hasFarm == 0) {
                    userLog[0].hasFarm = 1;
                    localStorage.setItem("userLog", JSON.stringify(userLog));
                    lookFarmRegister();
                }
            } else {
                alert("usuario possui fazenda");
            }
        }
    }
});