import { createRouter, createWebHistory } from "vue-router";
import HomeComponent from "./components/HomeComponent.vue";
import MarcaComponent from "./components/MarcaComponent.vue";
import LoginComponent from "./components/LoginComponent.vue";
import PerfilComponent from "./components/PerfilComponent.vue";
import ComprasComponent from "./components/ComprasComponent.vue";

const routes = [
    { path: "/", component: HomeComponent },
    { path: "/cubos/:marca", component: MarcaComponent },
    { path: "/login", component: LoginComponent },
    { path: "/profile", component: PerfilComponent },
    { path: "/purchases", component: ComprasComponent },
];

const router = createRouter({
    history: createWebHistory(),
    routes: routes
});

export default router;