<template>
  <div class="container text-center py-4">
    <h2 class="text-white pb-5">Tus compras</h2>
    <div>
      <table class="table table-primary table-bordered table-striped">
        <thead>
          <tr>
            <th>ID Pedido</th>
            <th>ID Cubo</th>
            <th>Fecha de Compra</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="compra in compras" :key="compra">
            <td>{{ compra.idPedido }}</td>
            <td>{{ compra.idCubo }}</td>
            <td>{{ compra.fechaPedido }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script>
import { AuthService } from './../services/AuthService';
import { CubosService } from './../services/CubosService';


const cubosService = new CubosService();
const authService = new AuthService();

export default {
  name: "ComprasComponent",
  data() {
    return {
      compras: []
    }
  },
  mounted() {
    if (authService.isLogged()) {
      cubosService.getCompras().then((response) => {
        this.compras = response.data;
      });
    } else {
      this.$router.push("/login");
    }
  }
}
</script>

<style></style>