import { type RouteConfig, route } from "@react-router/dev/routes";

export default [
  // Optional locale prefix: "/" = English (default), "/es" = Spanish.
  route(":lang?", "routes/home.tsx"),
] satisfies RouteConfig;
