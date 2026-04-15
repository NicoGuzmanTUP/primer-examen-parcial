import type { IUser } from "../../../types/IUser";
import { navigate } from "../../../utils/navigate";
import { checkAuthAndRedirect } from "../../../utils/auth";
import { saveUser } from "../../../utils/localStorage";

const form = document.getElementById("form") as HTMLFormElement;
const inputEmail = document.getElementById("email") as HTMLInputElement;
const inputPassword = document.getElementById("password") as HTMLInputElement;

form.addEventListener("submit", (e: SubmitEvent) => {
  e.preventDefault();
  const valueEmail = inputEmail.value;
  const valuePassword = inputPassword.value;

  const users: IUser[] = JSON.parse(localStorage.getItem("users") || "[]");

  const userFound = users.find(
    (user) => user.email === valueEmail && user.password === valuePassword,
  );

  if (userFound) {
    // userFound.loggedIn = true;
    // localStorage.setItem("userData", JSON.stringify(userFound));
      saveUser(userFound);

    userFound.role === "admin"
      ? navigate("/src/pages/admin/home/home.html")
      : navigate("/src/pages/store/home/home.html");    
  } else {
    alert("Credenciales incorrectas o el usuario no existe.");
  }
});

const initPage = () => {
  checkAuthAndRedirect(false, '/src/pages/store/home/home.html');
}

initPage();
