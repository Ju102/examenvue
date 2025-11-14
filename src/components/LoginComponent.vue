<template>
    <div class="container py-5">
        <form class="bg-primary rounded-2 ms-auto me-auto w-50 p-4" v-on:submit.prevent="tryLogin()">
            <h3 class="fw-bold">LOGIN</h3>
            <label class="form-label">Introduce tu email: </label>
            <input class="form-control" type="text" placeholder="Introduce tu email" v-model="tryUser.email">
            <label class="form-label">Introduce tu password: </label>
            <input class="form-control" type="text" placeholder="Introduce tu password" v-model="tryUser.password">
            <button class="btn btn-success mt-2">Iniciar Sesión</button>
        </form>
    </div>
</template>

<script>

import { AuthService } from './../services/AuthService';

const authService = new AuthService();

export default {
    name: "LoginComponent",
    data() {
        return {
            tryUser: {
                email: "",
                password: ""
            }
        }
    },
    mounted() {

    }
    , methods: {
        tryLogin() {
            authService.login(this.tryUser).then(response => {
                authService.saveToken(response.data.response);
                this.$router.push("/profile");
            })
        }
    }
}
</script>

<style></style>