import {
  createRoute,
  createRootRoute,
  createRouter,
} from "@tanstack/react-router";
import { RootLayout } from "./layout/RootLayout";
import { HomePage } from "@/pages/home";

const rootRoute = createRootRoute({
  component: RootLayout,
});

const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: HomePage,
});

export const router = createRouter({
  routeTree: rootRoute.addChildren([homeRoute]),
});
