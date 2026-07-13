
document.addEventListener("DOMContentLoaded", () => {
    if(userLocal.length==0){
        localStorage.setItem("login", false)
    }
    console.log(userLocal)
    if(!userLocal && !paginaAtual.includes("index.html")){
        
        setTimeout(()=>{
            
            window.location.href="index.html"
            
        },3000)
    }else{
        updateScreen()
    }
})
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

language.addEventListener("change", () => {
    cLang = language.value
    localStorage.setItem("lang", cLang)
    changeLang()
})


