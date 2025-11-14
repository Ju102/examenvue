<template>
    <div class="container text-center py-5">
        <h3 class="text-white">HOME</h3>
        <div class="row">
            <div class="p-4 bg-secondary card col-4" v-for="cubo in cubos" :key="cubo">
                <img class="rounded-2 ms-auto me-auto" style="width: 220px;" :src="cubo.imagen">
                <h1>{{ cubo.idCubo }}</h1>
                <h2>{{ cubo.nombre }}</h2>
                <h5>Precio: {{ cubo.precio }}€</h5>
                <button v-if="logged" class="btn btn-success" @click="hacerPedido(cubo.idCubo)">Hacer Pedido</button>
            </div>
        </div>
    </div>
</template>

<script>
import { AuthService } from './../services/AuthService';
import { CubosService } from './../services/CubosService';


const service = new CubosService();
const authService = new AuthService();

export default {
    name: "HomeComponent",
    data() {
        return {
            cubos: [],
            logged: false
        }
    },

    methods: {
        hacerPedido(id) {
            service.hacerCompra(id).then((response) => {
                console.log(response);
                this.$router.push("/purchases");
            })
        },
        cargarCubos() {
            service.getCubos().then((response) => {
                this.cubos = response.data;
            })
        }
    },
    mounted() {
        if (authService.isLogged()) {
            this.logged = true;
        }
        this.cargarCubos();
    },
}
</script>

<style></style>