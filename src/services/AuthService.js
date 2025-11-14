import axios from "axios";
import { Global } from "./../Global";

export class AuthService {
    login(log) {
        return new Promise(function (resolve) {
            var request = "api/manage/login";
            var url = Global.apiCubos + request;

            axios.post(url, log).then((response) => {
                resolve(response);
            })
        })
    }

    saveToken(token) {
        localStorage.setItem("auth_token", token);
    }

    isLogged() {
        return localStorage.getItem("auth_token") != null;
    }

    logout() {
        localStorage.clear();
    }

    getPerfil() {
        return new Promise(function (resolve) {
            let request = "api/manage/perfilusuario";
            let url = Global.apiCubos + request;

            let token = localStorage.getItem("auth_token");

            axios.get(url, {
                headers:
                {
                    "Authorization": `Bearer ${token}`,
                    "Content-type": "application/json"
                },
            }
            ).then((response) => {
                resolve(response);
            })
        })
    }
}