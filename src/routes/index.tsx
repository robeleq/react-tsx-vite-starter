import { createRoute, createRouter } from "@tanstack/react-router";

import { rootRoute } from "@/routes/__root";

import Welcome from "@/pages/welcome";
import Login from "@/pages/auth/login";
import Register from "@/pages/auth/register";
import ResetPassword from "@/pages/auth/reset-password";
import ConfirmPassword from "@/pages/auth/confirm-password";
import ForgotPassword from "@/pages/auth/forgot-password";
import VerifyEmail from "@/pages/auth/verify-email";
import Dashboard from "@/pages/dashboard";
import Profile from "@/pages/settings/profile";
import Password from "@/pages/settings/password";
import TwoFactor from "@/pages/settings/two-factor";
import TwoFactorChallenge from "@/pages/auth/two-factor-challenge";
import Appearance from "@/pages/settings/appearance";

export const welcomeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: Welcome,
});

export const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/dashboard",
  component: Dashboard,
});

export const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/login",
  component: Login,
});

export const registerRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/register",
  component: Register,
});

export const profileRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/settings/profile",
  component: Profile,
});

export const passwordRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/settings/password",
  component: Password,
});

export const resetPasswordRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/reset-password",
  component: ResetPassword,
});

export const confirmPasswordRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/confirm-password",
  component: ConfirmPassword,
});

export const forgotPasswordRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/forgot-password",
  component: ForgotPassword,
});

export const twoFactorRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/settings/two-factor",
  component: TwoFactor,
});

export const twoFactorChallengeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/two-factor-challenge",
  component: TwoFactorChallenge,
});

export const appearanceRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/settings/appearance",
  component: Appearance,
});

export const verifyEmailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/verify-email",
  component: VerifyEmail,
});

const routeTree = rootRoute.addChildren([
  welcomeRoute,
  loginRoute,
  registerRoute,
  dashboardRoute,
  profileRoute,
  passwordRoute,
  resetPasswordRoute,
  confirmPasswordRoute,
  forgotPasswordRoute,
  twoFactorRoute,
  twoFactorChallengeRoute,
  appearanceRoute,
  verifyEmailRoute,
]);

const router = createRouter({
  routeTree,
  defaultPreloadDelay: 0,
  basepath: "/", // Set this to your IIS Application Alias
});

declare module "@tanstack/react-router" {
  interface Register {
    routes: typeof routeTree;
  }
}

export { router };
