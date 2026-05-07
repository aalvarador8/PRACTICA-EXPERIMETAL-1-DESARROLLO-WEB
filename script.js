
const form = document.getElementById('registrationForm');

const validateForm = (event) => {

    event.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


    if (name === "") {
        alert("El nombre no puede estar vacío.", "error");
        return;
    }


    if (email === "") {
        alert("El correo electrónico no puede estar vacío.", "error");
        return;
    }

    if (!emailRegex.test(email)) {
        alert("El formato del correo no es correcto.", "error");
        return;
    }

    if (password.length < 8) {
        alert("La contraseña debe tener un mínimo de 8 caracteres.", "error");
        return;
    }


    alert("¡Registro completado con éxito!", "success");
    console.log("Datos validados:", { name, email, password });
};


form.addEventListener('submit', validateForm);