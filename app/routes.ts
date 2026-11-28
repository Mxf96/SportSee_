import {
  type RouteConfig,
  index,
  layout,
  route,
} from "@react-router/dev/routes";

export default [
  // Route publique
  index("./routes/login.tsx"),

  // Routes nécessitant une authentification
  layout("./routes/protected-layout.tsx", [
    route("dashboard", "./routes/dashboard.tsx"),
    route("profile", "./routes/profile.tsx"),
  ]),

  // Toutes les routes inexistantes
  route("*", "./routes/not-found.tsx"),
] satisfies RouteConfig;