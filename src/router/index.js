import Vue from 'vue'
import VueRouter from 'vue-router'

Vue.use(VueRouter)

const routes = [
    {
        path: '/',
        name:'index',
        redirect: '/index'
    },
    {
        path: '/index',
        component: () => import('../views/index')
    }
]

export default new VueRouter({routes})
