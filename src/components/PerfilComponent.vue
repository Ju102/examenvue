<template>
  <div class="container text-white text-center p-5" v-if="perfil">
    <h3>¡Bienvenido, {{ perfil.nombre }}!</h3>
    <h5>Tu email: {{ perfil.email }}</h5>
    <p>Tu ID de usuario: {{ perfil.idUsuario }}</p>
  </div>
</template>

<script>
import { AuthService } from './../services/AuthService';


const service = new AuthService();

export default {
  name: "PerfilComponent",
  data() {
    return {
      perfil: null
    }
  },
  mounted() {

    if (service.isLogged()) {

      service.getPerfil().then((response) => {
        this.perfil = response.data;
      });
    } else {
      this.$router.push("/login");
    }
  }
}
</script>

<style></style>