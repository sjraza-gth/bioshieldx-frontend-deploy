import { createRouter, createWebHistory } from "vue-router";
import ScanListView from "../views/ScanListView.vue";
import ScanDetailView from "../views/ScanDetailView.vue";

const routes = [
  {
    path: "/",
    component: ScanListView
  },
  {
    path: "/scan/:id",
    component: ScanDetailView,
    props: true
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;