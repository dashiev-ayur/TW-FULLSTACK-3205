import {
  createRoute,
  createRootRoute,
  createRouter,
} from '@tanstack/react-router'
import { RootLayout } from './layout/RootLayout'
import { HomePage } from '@/pages/home'
import { JobDetailPage } from '@/pages/job-detail'

const rootRoute = createRootRoute({
  component: RootLayout,
})

const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: HomePage,
})

const jobDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/jobs/$jobId',
  component: JobDetailPage,
})

const routeTree = rootRoute.addChildren([homeRoute, jobDetailRoute])

export const router = createRouter({
  routeTree,
})

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}
