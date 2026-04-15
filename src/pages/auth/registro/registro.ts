import type { IUser } from "../../../types/IUser";
import type { Rol } from "../../../types/Rol";

import { navigate } from "../../../utils/navigate";
import { checkAuthAndRedirect } from "../../../utils/auth";

const form = document.getElementById("form") as HTMLFormElement;
const inputName = document.getElementById("name") as HTMLInputElement;
const inputLastName = document.getElementById("lastname") as HTMLInputElement;
const inputEmail = document.getElementById("email") as HTMLInputElement;
const inputPassword = document.getElementById("password") as HTMLInputElement;
const inputConfirmPassword = document.getElementById("confirmPassword") as HTMLInputElement;

const msgFuerza = document.getElementById("msg-fuerza") as HTMLParagraphElement;
const msgCoincidencia = document.getElementById("msg-coincidencia") as HTMLParagraphElement;

inputPassword.addEventListener("input", () => {
  const valor = inputPassword.value;
  
  if (valor.length === 0) {
    msgFuerza.textContent = ""; // Limpiar si está vacío
  } else if (valor.length < 8) {
    msgFuerza.textContent = "Débil: Mínimo 8 caracteres";
    msgFuerza.style.color = "red";
  } else {
    msgFuerza.textContent = "Aceptable";
    msgFuerza.style.color = "green";
  }
  
  // Re-validar coincidencia por si modifica la contraseña original después de escribir la segunda
  validarCoincidencia(); 
});

inputConfirmPassword.addEventListener("input", () => {
  validarCoincidencia();
});

form.addEventListener("submit", (e: SubmitEvent) => {
  e.preventDefault();
  const valueName = inputName.value;
  const valueLastName = inputLastName.value;
  const valueEmail = inputEmail.value.toLowerCase();
  const valuePassword = inputPassword.value;
  const valueConfirmPassword = inputConfirmPassword.value;
  
  const rolPredefinido: Rol = "client";

  if(valuePassword === valueConfirmPassword) {
    const users: IUser[] = JSON.parse(localStorage.getItem("users") || "[]");

    const newUser: IUser = {
      name: valueName,
      lastName: valueLastName,
      email: valueEmail,
      password: valuePassword,
      role: rolPredefinido,
      loggedIn: false
    };

    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));

    alert(`Registro exitoso. Bienvenido, ${valueName}!`);
    navigate("/src/pages/auth/login/login.html");
  } else {
      alert("Las contraseñas no coinciden");
    }
      
});

function validarCoincidencia() {
  const pass1 = inputPassword.value;
  const pass2 = inputConfirmPassword.value;

  if (pass2.length === 0) {
    msgCoincidencia.textContent = "";
  } else if (pass1 === pass2) {
    msgCoincidencia.textContent = "Las contraseñas coinciden";
    msgCoincidencia.style.color = "green";
  } else {
    msgCoincidencia.textContent = "Las contraseñas no coinciden";
    msgCoincidencia.style.color = "red";
  }
}

const initPage = () => {
  checkAuthAndRedirect(false, '/src/pages/store/home/home.html');
}

initPage();