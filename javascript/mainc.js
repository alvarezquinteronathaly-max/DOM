const form = document.getElementById("formulario");
const nameIpt = document.getElementById("nameIpt");
const emailIpt = document.getElementById("emailIpt");
const edadIpt = document.getElementById("edadIpt");
const alertContainer = document.getElementById("alertContainer");
const clearBtn = document.getElementById("clearBtn");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    alertContainer.innerHTML = "";

    let errores = [];

    // Validar nombre
    if (nameIpt.value.length < 3 || !/^[A-Za-z]+$/.test(nameIpt.value)) {
        errores.push("El nombre debe tener al menos 3 letras y solo letras.");
    }

    // Validar email
    if (!emailIpt.value.includes("@")) {
        errores.push("El email no es válido.");
    }

    // Validar edad
    if (edadIpt.value <= 0) {
        errores.push("La edad debe ser un número positivo.");
    }

    // Mostrar errores
    if (errores.length > 0) {
        errores.forEach(error => {
            alertContainer.innerHTML += `
                <div class="alert alert-danger">
                    ${error}
                </div>
            `;
        });
    } else {
        alertContainer.innerHTML = `
            <div class="alert alert-success">
                Formulario enviado correctamente ✅
            </div>
        `;
    }
});

// Botón limpiar
clearBtn.addEventListener("click", () => {
    form.reset();
    alertContainer.innerHTML = "";
});