import { createApp } from 'vue'
import './assets/main.css'
import App from './App.vue'

import { library } from '@fortawesome/fontawesome-svg-core'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'

// import {  } from "@fortawesome/free-solid-svg-icons";
import { faCircle, faCircleCheck } from "@fortawesome/free-regular-svg-icons";
// import { faGithub } from "@fortawesome/free-brands-svg-icons";

library.add(faCircle, faCircleCheck)


const app = createApp(App)
app.component('font-awesome-icon', FontAwesomeIcon)
app.mount('#app')
