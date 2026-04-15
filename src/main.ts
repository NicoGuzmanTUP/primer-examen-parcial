import { checkAuhtUser } from "./utils/auth";

const initPage = () => {
  console.log("inicio de pagina main");
  checkAuhtUser(
    "/src/pages/auth/login/login.html",
    "/src/pages/client/home/home.html",
    "admin"
  );
};
initPage();
