import {createApp} from "vue";
import container from "./pages/container.vue"
import commodity from "./pages/commodity.vue";
import category from "./pages/category.vue";
import createCommodity from "./pages/createCommodity.vue";
import {createMemoryHistory, createRouter} from "vue-router";
import promotion from "./pages/promotion.vue";
import finance from "./pages/finance.vue";
import user from "./pages/user.vue";

const routes = [
    {path:"/commodity", component: commodity},
    {path:"/createCommodity", component: createCommodity},
    {path:"/category", component: category},
    {path:"/promotion", component: promotion},
    {path:"/finance", component: finance},
    {path:'/user',component: user},
];
const router = createRouter({
    history: createMemoryHistory(),
    routes,
})

createApp(container).use(router).mount("#app");