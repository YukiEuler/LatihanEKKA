import { createRouter, createWebHistory } from 'vue-router'
import HomeView from './views/HomeView.vue'
import ModulesView from './views/ModulesView.vue'
import LessonView from './views/LessonView.vue'
import PracticeSetupView from './views/PracticeSetupView.vue'
import PracticeView from './views/PracticeView.vue'
import ProgressView from './views/ProgressView.vue'
import BadgesView from './views/BadgesView.vue'

export default createRouter({
  history:createWebHistory(),
  scrollBehavior:()=>({top:0}),
  routes:[
    {path:'/',component:HomeView},
    {path:'/materi',component:ModulesView},
    {path:'/materi/:moduleId',component:LessonView},
    {path:'/latihan',component:PracticeSetupView},
    {path:'/latihan/sesi',component:PracticeView},
    {path:'/progres',component:ProgressView},
    {path:'/badge',component:BadgesView},
    {path:'/:pathMatch(.*)*',redirect:'/'},
  ]
})
