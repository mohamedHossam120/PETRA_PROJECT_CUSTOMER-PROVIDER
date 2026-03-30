import {
  type RouteConfig,
  index,
  route,
  layout,
  prefix,
} from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("login", "routes/login.tsx"),
  route("category", "routes/category.tsx"),
  route("service", "routes/services.tsx"),
  ...prefix("customer", [route("signup", "routes/customerSignUp.tsx")]),
  ...prefix("provider", [route("signup", "routes/providerSignUp.tsx")]),
] satisfies RouteConfig;
