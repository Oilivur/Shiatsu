import { createApp } from "vue";
import App from "./App.vue";
import router from "./router/router.js";
import "boxicons/css/boxicons.min.css";
import './assets/css/variables.css'
import "@fontsource/gelasio/400.css";


const app = createApp(App);

app.use(router).mount("#app");
