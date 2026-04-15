import type { Rol } from "./Rol";

export interface IUser {
  name?: string;
  lastName?: string;
  email: string;
  password: string;
  loggedIn: boolean;
  role: Rol;
}
