import { createRouter, createWebHistory } from "vue-router";
import MangasView  from "../views/MangasView.vue";
import AutoresView from "../views/AutoresView.vue";

const routes = [
  { path: "/mangas",  name: "mangas",  component: MangasView },
  { path: "/autores", name: "autores", component: AutoresView },
  { path: "/",        redirect: "/mangas" },
];

export default createRouter({ history: createWebHistory(), routes });
