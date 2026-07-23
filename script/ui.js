// INTERAÇÕES DE TELA

function loadTheme() {
    darkTheme = JSON.parse(localStorage.getItem("theme"));
    if (darkTheme) {
        section.classList.add("dark");
        if (!screenPlot) {
            areaPlot.classList.remove("ligth");
            sideMenu.classList.remove("ligth");
            sideMenu.classList.add("side");
            menuAddPlot.classList.add("side");
            areaPlot.classList.add("side");
        }
    } else {
        section.classList.remove("dark");
        if (!screenPlot) {
            areaPlot.classList.add("ligth");
            sideMenu.classList.add("ligth");
            menuAddPlot.classList.add("ligth");
            menuAddPlot.classList.remove("side");
            areaPlot.classList.remove("side");
            sideMenu.classList.remove("side");
        }
    }
}

function theme() {
    darkTheme = !darkTheme;
    if (darkTheme) {
        sideMenu.classList.add("side");
        menuAddPlot.classList.add("side");
        areaPlot.classList.add("side");
        section.classList.add("dark");
        section.classList.add("dark");
    } else {
        menuAddPlot.classList.remove("side");
        section.classList.remove("dark");
        areaPlot.classList.remove("side");
        sideMenu.classList.remove("side");
        sideMenu.classList.add("ligth");
        areaPlot.classList.add("ligth");
    }
    localStorage.setItem("theme", darkTheme);
}

function plotSideMenu() {
    window.location.href = "plots.html";
    screenPlot = true;
    loadScreenPlots();
    loadTheme();
}

function backHome() {
    window.location.href = "dashboard.html";
}

function closeMenu() {
    if (!lookModal) {
        menuOn = !menuOn;

        sideMenu.classList.toggle("open");
        content.classList.toggle("blur");
        areaPlot.classList.remove("ligth");
        // document.documentElement.requestFullscreen()
    }
}
//LINGUAGEM

function loadLang() {
    cLang = localStorage.getItem("lang");

    if (!cLang) {
        cLang = "pt";
    }
    console.log(cLang);
    changeLang();
}

function changeLang() {
    elements.forEach((el) => {
        var key = el.dataset.lang;
        el.innerHTML = lang[cLang][key];
    });
}

function removeLocalS() {
    if (confirm("Deseja realmente excluir(Ação irreversível)")) {
        localStorage.removeItem("plot");
        localPlot = [];
        updateScreen();
    }
}

function quitAccount() {
    if (confirm("Deseja realmente sair")) {
        localStorage.setItem("login", false);
        const userLocal = JSON.parse(localStorage.getItem("login"));
        localStorage.removeItem("userName");
        localStorage.removeItem("userLog");
        if (!userLocal && !paginaAtual.includes("index.html")) {
            setTimeout(() => {
                window.location.href = "index.html";
            }, 3000);
        }
    } else {
        closeMenu();
    }
}

function showAlert() {
    modalAlerts.classList.add("opened");
    setTimeout(() => {
        modalAlerts.classList.remove("opened");
        notification.innerHTML = "";
        lookModalopened.focus();
        lookModalopened = "";
    }, 3000);
}

function grattingName() {
    let registeredUserName = userLog[0].nome;
    gratt.innerHTML = `Bem vindo, ${registeredUserName.split(" ")[0]}`;
}