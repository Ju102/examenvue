import { Global } from "./../Global";
import axios from "axios";

export class CubosService {

    getCubos() {
        return new Promise(function (resolve) {
            var request = "api/cubos";
            var url = Global.apiCubos + request;
            axios.get(url).then((response) => {
                resolve(response);
            });
        });
    }

    getMarcas() {
        return new Promise(function (resolve) {
            var request = "api/cubos/marcas";
            var url = Global.apiCubos + request;
            axios.get(url).then((response) => {
                resolve(response);
            });
        });
    }

    getCubosByMarca(marca) {
        return new Promise(function (resolve) {
            var request = "api/cubos/cubosmarca/" + marca;
            var url = Global.apiCubos + request;
            axios.get(url).then((response) => {
                resolve(response);
            })
        });
    }

    getCompras() {
        return new Promise(function (resolve) {
            var request = "api/compra/comprasusuario";
            var url = Global.apiCubos + request;

            let token = localStorage.getItem("auth_token");

            axios.get(url, {
                headers: {
                    "Authorization": `Bearer ${token}`,
                    "Content-type": "application/json"
                }
            }
            ).then((response) => {
                resolve(response);
            });
        });
    }

    hacerCompra(id) {
        return new Promise(function (resolve) {
            var request = "api/compra/insertarpedido/" + id;
            var url = Global.apiCubos + request;

            let token = localStorage.getItem("auth_token");

            axios.post(url, "", {
                headers: { "Authorization": `Bearer ${token}`, "Content-Type": "application/json" }
            }).then(response => {
                resolve(response);
            })
        })
    }
}