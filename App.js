const botao = document.getElementById("toggleTema");
const body = document.body;
const titulo = document.getElementById("titulo");

/*Carregar tema salvo */
const temaSalvo = localStorage.getItem("tema");

if (temaSalvo) {
    body.classList.add(temaSalvo);

    if (temaSalvo === "light") {
        titulo.textContent = "Tema Claro";
    } else {
        titulo.textContent = "Tema Escuro";
    }
} else {
    body.classList.add("dark"); // padrão
}

/*Alternar tema */
botao.addEventListener("click", () => {

    if (body.classList.contains("dark")) {
        body.classList.remove("dark");
        body.classList.add("light");
        titulo.textContent = "Tema Claro";

        localStorage.setItem("tema", "light");

    } else {
        body.classList.remove("light");
        body.classList.add("dark");
        titulo.textContent = "Tema Escuro";

        localStorage.setItem("tema", "dark");
    }

});