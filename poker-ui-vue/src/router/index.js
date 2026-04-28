import { createRouter, createWebHistory } from 'vue-router'
import PlayerDetails from '../views/PlayerDetails.vue'
import PokerView from '../views/PokerView.vue'

const routes = [
    {
        path: '/',
        name: 'PlayerDetails',
        component: PlayerDetails,
    },
    {
        path: '/pokerView',
        name: 'PokerView',
        component: PokerView,
    }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

export default router