import Vue from 'vue'
import App from './App.vue'
import router from './router'

import './quasar'
import './styles/init.sass'


import Vant from 'vant';
import 'vant/lib/index.css';
import { ActionSheet } from 'vant';

Vue.use(ActionSheet);

Vue.use(Vant);


Vue.config.productionTip = false

new Vue({
  router,
  render: h => h(App),
}).$mount('#app')
