import { createWebHistory, createRouter } from 'vue-router'
import Index from '@/pages/frontend/index.vue'
import Login from '@/pages/frontend/login.vue'
import Signup from '@/pages/frontend/signup.vue'
import Products from '@/pages/frontend/products.vue'
import ProductDetail from '@/pages/frontend/productdetail.vue'
import NotFound from '@/pages/frontend/notfound.vue'
import dashboard from '@/pages/backend/dashboard.vue'

const routes = [
  { path: '/', name: 'index', component: Index },
  { path: '/login', name: 'login', component: Login },
  { path: '/signup', name: 'signup', component: Signup },
  { path: '/products', name: 'products', component: Products },
  {
    path: '/products/:id',
    name: 'ProductDetail',
    component: ProductDetail,
    props: true
  },
  { path: '/dashboard', name: 'dashboard', component: dashboard },
  { path: '/:catchAll(.*)', name: 'NotFound', component: NotFound }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role');

  const publicPaths = ['/', '/login', '/signup', '/products'];

  // หน้า public เข้าถึงได้ทุกคน
  if (publicPaths.includes(to.path) || to.path.startsWith('/products/')) {
    return next();
  }

  // ถ้าไม่ login → redirect ไป login
  if (!token) {
    return next('/login');
  }

  // ถ้า user ธรรมดา พยายามเข้าหน้า dashboard → redirect /
  if (to.path === '/dashboard' && role !== 'admin') {
    return next('/');
  }

  // ถ้า login แล้ว แต่ไปหน้า login/signup → redirect
  if ((to.path === '/login' || to.path === '/signup') && token) {
    return role === 'admin' ? next('/dashboard') : next('/');
  }

  next();
});




export default router