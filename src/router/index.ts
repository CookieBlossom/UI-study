import { createRouter, createWebHistory, type RouteRecordRaw } from "vue-router";

//Auth
import LoginEcommerce from "../views/auth/LoginEcommerce.vue";
//Home
import HomeEcommerce from "../views/home/HomeEcommerce.vue";
import HomeLibrary from "../views/home/HomeLibrary.vue";
const routes: Array<RouteRecordRaw> = [
  { path: "/", redirect: '/auth/login-ecommerce' },
  { path: "/auth/login-ecommerce", component: LoginEcommerce },
  { path: "/home/ecommerce", component: HomeEcommerce },
  { path: "/home/library", component: HomeLibrary }
];
const router = createRouter({
  history: createWebHistory(),
  routes,
});
export default router;