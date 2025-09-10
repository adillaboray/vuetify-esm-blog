import { createRouter, createWebHashHistory } from "vue-router"
import Login from "./components/Login.js"
import Admin from "./components/Admin.js"
import { authStore } from "./stores/auth.js"

const routes = [
    {
        path: '/',
        redirect: '/login'
    },
    {
        path: '/login',
        name: 'Login',
        component: Login,
        meta: { requiresGuest: true }
    },
    {
        path: '/admin',
        name: 'Admin',
        component: Admin,
        meta: { requiresAuth: true }
    }
]

const router = createRouter({
    history: createWebHashHistory(),
    routes
})

router.beforeEach((to, from, next) => {
    const isAuthenticated = authStore.isAuthenticated.value
    
    console.log('Auth check:', {
        to: to.path,
        isAuthenticated,
        isInitialized: authStore.isInitialized,
        hasToken: !!authStore.token,
        hasUser: !!authStore.user
    })

    if (to.meta.requiresAuth && !isAuthenticated) {
        console.log('Redirecting to login - not authenticated')
        next('/login')
    } else if (to.meta.requiresGuest && isAuthenticated) {
        console.log('Redirecting to admin - already authenticated')
        next('/admin')
    } else {
        console.log('Proceeding to route')
        next()
    }
})

export default router