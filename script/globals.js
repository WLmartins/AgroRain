
//LOGIN

const paginaAtual = window.location.pathname

//TELA

const section = document.getElementById("section1")
const content = document.getElementById("content")
const header = document.getElementById("header")

//CLIMA, TEMPERATURA E LOCALIZAÇÃO

const temperature = document.getElementById("temperature")
const weather = document.getElementById("weather")
const weatherImage = document.getElementById("weatherImage")
let latitude
let longitude


let cidade;
let estado;
let temperatureNet;
let dadosWeather;
let cloudImage;
let phraseImg;

//LOGIN
const modalLogin = document.getElementById("modalLogin")
const modalCadastro = document.getElementById("modalCadastro")
const overlay = document.getElementById("overlay")
const email = document.getElementById("emailLogin")
const password = document.getElementById("passwordLogin")
const userLocal = JSON.parse(localStorage.getItem("login"))
const gratt = document.getElementById("gratt")
const userLog = JSON.parse(localStorage.getItem("userLog")) || []


//REGISTRO FAZENDA


const registerFarm = document.getElementById("registerFarm")
const nameFarm = document.getElementById("nameFarm")


//CADASTRO

const name = document.getElementById("name")
const emailCad = document.getElementById("emailCad")
const phone = document.getElementById("phone")
const passwordRegister = document.getElementById("passwordRegister")
const confirmPasswordLogin = document.getElementById("confirmPasswordLogin")

//MAPA




//ANIMAÇÃO LOADING

const loading = document.getElementById("loading")


//MENU LATERAL

const sideMenu = document.getElementById("sideMenu")

//ADIÇÃO, VISUALIZAÇÃO DE TALHÕES

const menuAddPlot = document.getElementById("menuAddPlot")
const areaPlot = document.getElementById("areaPlot")
const tablePlots = document.getElementById("tablePlots")
const tbodyTable = document.getElementById("tbodyTable")
const namePlot = document.getElementById("namePlot")
const haPlot = document.getElementById("haPlot")

const localPlot = JSON.parse(localStorage.getItem("plot")) || []

const modalPlotSettings = document.getElementById("modalPlotSettings")
const namePlotSettings = document.getElementById("namePlotSettings")
//MOSTRADORES DE STATUS

const countPlot = document.getElementById("countPlot")
const countArea = document.getElementById("countArea")
const thisWeek = document.getElementById("thisWeek")
const notification = document.getElementById("notification")
const nameFarmDisplay = document.querySelectorAll(".nameFarmDisplay")

//MODAIS DE NOTIFICAÇÃO

const modalAlerts = document.getElementById("modalAlert")



//VERIFICAÇÃO DE ESTADOS

let lookModalopened;
let menuOn = false;
let screenPlot = false;
let lookModal = false;
let darkTheme = false;

//LINGUAGEM

const language = document.getElementById("nationalLang")
const elements = document.querySelectorAll("[data-lang]")
let cLang;

const lang = {
    pt: {
        newP: "Novo Talhão",
        statistics: "Estatísticas",
        settings: "Configurações",
        menu: "Menu",
        namePlot: "Talhão",
        save: "Salvar",
        registeredPlots: "Talhões Registrados",
        totalArea: "área total",
        accumulatedRainfall: "Total acumulado",
        activeAlerts: "Alertas ativos",
        plot: "Talhões",
        name: "Nome",
        area: "Área",
        lastRain: "Última chuva",
        accumulated: "Acumulado (Mês)",
        status: "Status",
        alertLang: "ALERTA",
        confirmLang: "confirmar",
        password: "Senha",
        confirmPassword: "Confirmar senha",
        phone: "Telefone",
        register: "Cadastro",
        email: "E-mail",
        noRegister: "Não possui cadastro?",
        clickMregister: "clique aqui",
        welcome: "Bem vindo,"


    },
    en: {
        newP: "New Plot",
        statistics: "Statistics",
        settings: "Settings",
        menu: "Menu",
        namePlot: "Plot",
        save: "Save",
        registeredPlots: "Registered Plots",
        totalArea: "Total area",
        accumulatedRainfall: "Accumulated rainfall",
        activeAlerts: "Active alerts",
        plot: "Plot",
        name: "Name",
        area: "Area",
        lastRain: "Last rain",
        accumulated: "Accumulated(Month)",
        status: "Status",
        alertLang: "Alert",
        confirmLang: "confirm",
        password: "Password",
        confirmPassword: "Confirm password",
        phone: "phone",
        register: "Register",
        email: "E-mail",
        noRegister: "Don't have an account",
        clickMregister: "click here",
        welcome: "Welcome,"


    }
}
