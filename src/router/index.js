import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: '/',
            name: 'home',
            component: HomeView
        },
        {
            path: '/research',
            name: 'research',
            component: () => import('../views/ResearchView.vue')
        },
        {
            path: '/doctoral',
            name: 'doctoral',
            component: () => import('../views/DoctoralView.vue')
        },
        {
            path: '/singularity',
            name: 'singularity',
            component: () => import('../views/CoreSingularity.vue')
        },
        {
            path: '/contact',
            name: 'contact',
            component: () => import('../views/ContactView.vue')
        },
        {
            path: '/project/:id',
            name: 'project-detail',
            component: () => import('../views/ProjectDetailView.vue'),
            props: true
        }
    ],
    scrollBehavior() {
        return { top: 0 }
    }
})

export default router
