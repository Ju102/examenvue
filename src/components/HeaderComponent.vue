<template>
    <nav class="navbar navbar-expand-lg bg-primary">
        <div class="container-fluid">
            <a class="navbar-brand" href="#">RUBIK</a>
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse"
                data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false"
                aria-label="Toggle navigation">
                <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse" id="navbarSupportedContent">
                <ul class="navbar-nav me-auto mb-2 mb-lg-0">
                    <li class="nav-item">
                        <router-link class="nav-link" aria-current="page" to="/">Home</router-link>
                    </li>

                    <li class="nav-item dropdown">
                        <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown"
                            aria-expanded="false">
                            Marcas
                        </a>
                        <ul class="dropdown-menu">
                            <li v-for="marca in marcas" :key="marca"><router-link class="dropdown-item"
                                    :to='"/cubos/" + marca'>{{ marca }}</router-link></li>
                        </ul>
                    </li>

                    <li class="nav-item">
                        <router-link class="nav-link" aria-current="page" to="/login">Login</router-link>
                    </li>
                    <li class="nav-item">
                        <router-link class="nav-link" aria-current="page" to="/profile">Perfil</router-link>
                    </li>
                    <li class="nav-item">
                        <router-link class="nav-link" aria-current="page" to="/purchases">Compras</router-link>
                    </li>
                    <li class="nav-item">
                        <button class="nav-link" aria-current="page" @click="cerrarSesion()">Logout</button>
                    </li>
                </ul>
            </div>
        </div>
    </nav>
</template>

<script>

import { AuthService } from './../services/AuthService';
import { CubosService } from './../services/CubosService';

const service = new CubosService();
const authService = new AuthService();

export default {
    name: "HeaderComponent",
    data() {
        return {
            marcas: []
        }
    },
    methods: {
        cerrarSesion() {
            authService.logout();
            this.$router.push("/login");
        }
    },
    mounted() {
        service.getMarcas().then((response) => { this.marcas = response.data });
    }
}
</script>

<style></style>