import type { IUser } from "../types/IUser";
import type { Rol } from "../types/Rol";
import { getUSer, removeUser } from "./localStorage";
import { navigate } from "./navigate";

export const checkAuhtUser = (
  redireccion1: string,
  redireccion2: string,
  rol: Rol,
  optional: boolean = false,
) => {
  console.log("comienzo de checkeo");

  if (optional) return;

  const user = getUSer();

  if (!user) {
    console.log("no existe en local");
    navigate(redireccion1);
    return;
  } else {
    console.log("existe pero no tiene el rol necesario");

    const parseUser: IUser = JSON.parse(user);
    if (parseUser.role !== rol) {
      navigate(redireccion2);
      return;
    }
  }
};

export const logout = () => {
  removeUser();
  navigate("/src/pages/auth/login/login.html");
};

export const requireAuth = (redirectTo: string = "/src/pages/auth/login/login.html") => {
  const user = getUSer();
  if (!user) {
    alert("Debes iniciar sesión para acceder a esta página");
    navigate(redirectTo);
    return false;
  }
  return true;
};

export const checkAuthAndRedirect = (
  requireAuth: boolean,
  redirectPath: string,
  alertMessage?: string
) => {
  const user = getUSer();
  const isAuthenticated = !!user;

  if (requireAuth && !isAuthenticated) {
    if (alertMessage) alert(alertMessage);
    navigate(redirectPath);
  }

  if (!requireAuth && isAuthenticated) {
    navigate(redirectPath);
  }
};

