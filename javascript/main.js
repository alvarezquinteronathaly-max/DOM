const mainTitle = document.getElementById("mainTitle");
const nameIpt = document.getElementById("nameIpt");
const formBtn = document.getElementById("formBtn");
const greeting = document.getElementById("greeting");
const feedbackAlert = document.getElementById("feedbackAlert");
const emailIpt = document.getElementById("emailIpt");
const edadIpt = document.getElementById("edadIpt");

formBtn.addEventListener("click", (evento) => {
    evento.preventDefault();

    const name = nameIpt.value;
    const email = emailIpt.value;
    const edad = edadIpt.value;

    if (name === "" || email === "" || edad === "") {
        feedbackAlert.style.display = "block";
        greeting.innerText = "";
    } else {
        feedbackAlert.style.display = "none";
        greeting.innerText = `¡Hola, ${name}! Tu correo es ${email} y tienes ${edad} años.`;
    }
});