import { createRouter, createWebHistory, type RouteRecordRaw } from "vue-router";

//Auth
import LoginEcommerce from "../views/auth/LoginEcommerce.vue";
import LoginAnime from "../views/auth/LoginAnime.vue";
import LoginFinance from "../views/auth/LoginFinance.vue";

//Home
import HomeEcommerce from "../views/home/HomeEcommerce.vue";
import HomeAnime from "../views/home/HomeAnime.vue";
import HomeFinance from "../views/home/HomeFinance.vue";

const routes: Array<RouteRecordRaw> = [
  { path: "/", redirect: '/auth/login-ecommerce' },
  { path: "/auth/login-ecommerce", component: LoginEcommerce },
  { path: "/auth/login-anime", component: LoginAnime },
  { path: "/auth/login-finance", component: LoginFinance },
  { path: "/home/ecommerce", component: HomeEcommerce },
  { path: "/home/anime", component: HomeAnime },
  { path: "/home/finance", component: HomeFinance }
];
const router = createRouter({
  history: createWebHistory(),
  routes,
});
export default router;