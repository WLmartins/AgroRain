
document.addEventListener("DOMContentLoaded", () => {
    loadLang()
    console.log(userLocal)
    if (userLocal && !paginaAtual.includes("./html/dashboard.html")) {
        setTimeout(() => {


            window.location = "./html/dashboard.html"
            email.value = ""
            password.value = ""
        }, 5000)

    }

})

function load() {
    overlay.style.display = "block"
    loading.style.display = "block"


}

function modalRegister() {
    modalLogin.style.display = "none"
    load()

    setTimeout(() => {
        overlay.style.display = "none"
        loading.style.display = "none"
        modalCadastro.style.display = "flex"
        name.focus()
    }, 3000)


}


modalCadastro.addEventListener("keydown", (e) => {

    if (name.value != "" && e.key == "Enter") {
        if (name.value.length < 3) {
            alert("nome invalido")
            name.focus()
        } else {

            emailCad.focus()
        }
    }
    if (emailCad.value != "" && e.key == "Enter") {
        if (!emailCad.checkValidity()) {
            alert("E-mail invalido")
            emailCad.focus()
        } else {

            phone.focus()
        }
    }
    if (phone.value != "" && e.key == "Enter") {
        if (!phone.checkValidity()) {
            alert("numero invalido")
            emailCad.focus()
        } else {

            passwordRegister.focus()
        }
    }
    if (passwordRegister.value != "" && e.key == "Enter") {

        confirmPasswordLogin.focus()
    }
    if (confirmPasswordLogin.value != "" && e.key == "Enter") {

        if (passwordRegister.value != confirmPasswordLogin.value) {
            alert("As senhas não coincidem")
        } else {

            registerAccount()
        }
    }
})



function registerAccount() {

    let userRegister = {
        name: name.value,
        email: emailCad.value,
        phone: phone.value,
        password: confirmPasswordLogin.value
    }

    fetch("/cadastro", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(userRegister)

    })

    .then(resposta=> resposta.json())
    .then(dados=>{
        if(dados.encontrado){
            alert("Email já cadastrado!")
        }else{
            alert(`usuario ${name.value} cadastrado com sucesso!`)
            name.value = ""
    emailCad.value = ""
    phone.value = ""
    passwordRegister.value = ""
    confirmPasswordLogin.value = ""

    modalCadastro.style.display = "none"
    load()

    setTimeout(() => {
        overlay.style.display = "none"
        loading.style.display = "none"
        modalLogin.style.display = "flex"
    }, 5000)

        }
    })
    
}


function loadLang() {
    /*cLang = localStorage.getItem("lang")*/
    cLang = navigator.language.slice(0, 2)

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
email.addEventListener("keydown", (e) => {
    if (e.key == "Enter" && email.value != "") {
        password.focus()
    }
    password.addEventListener("keydown", (e) => {
        if (e.key == "Enter" && password.value != "") {
            enterAccount()
        }

    })
})
function enterAccount() {
    let log = {
        email: email.value,
        password: password.value
    }


    fetch("/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(log)
    })

        .then(resposta => resposta.json())
        .then(dados => {

            if (password.value == "" || email.value == "") {
                alert("Impossivel continuar")

            }
            else {
                if (dados.success) {
                    email.value = ""
                    password.value = ""
                    const userLoggedIn =
                    {
                        id: dados.id,
                        nome: dados.user,
                        hasFarm: dados.hasFarm
                    }

                    userLog.push(userLoggedIn)
                    localStorage.setItem("userLog", JSON.stringify(userLog))

                    load()
                    localStorage.setItem("login", true)
                    const userLocal = JSON.parse(localStorage.getItem("login"))
                    console.log(userLocal)
                    if (userLocal && !paginaAtual.includes("dashboard.html")) {

                        setTimeout(() => {
                            window.location.href = "dashboard.html"
                            email.value = ""
                            password.value = ""
                        }, 5000)
                    }

                } else {
                    alert("E-mail ou senha incorretos")
                }
            }
        })
}

