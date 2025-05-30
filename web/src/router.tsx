import { lazy } from "solid-js";
import { Route, Router } from "@solidjs/router";

const Home = lazy(() => import("@/routes/home"));

// Auth routes
const Login = lazy(() => import("@/routes/auth/login"));
const Register = lazy(() => import("@/routes/auth/register"));
const OAuthSuccess = lazy(() => import("@/routes/auth/success"));
const OAuthFailure = lazy(() => import("@/routes/auth/failure"));
const ResetPassword = lazy(() => import("@/routes/auth/reset-password"));
const ForgotPassword = lazy(() => import("@/routes/auth/forgot-password"));

// Workspace routes
const WorkspaceHome = lazy(() => import("@/routes/workspaceSlug/home"));
const WorkspaceSettings = lazy(() => import("@/routes/workspaceSlug/settings"));

// Individual Modules
const HumanResources = lazy(() => import("@/routes/workspaceSlug/hr"));

const Workflows = lazy(() => import("@/routes/workspaceSlug/workflows"));
const WorkflowBuilder = lazy(() => import("@/routes/workspaceSlug/workflows/workflowSlug"));

const Forms = lazy(() => import("@/routes/workspaceSlug/forms"));
const FormBuilder = lazy(() => import("@/routes/workspaceSlug/forms/formSlug"));

// Not found
const NotFound = lazy(() => import("@/routes/notFound"));

export function AppRouter() {
  return (
    <Router>
      <Route path="/" component={Home} />

      <Route path="/auth">
        <Route path="/login" component={Login} />
        <Route path="/register" component={Register} />
        <Route path="/reset-password" component={ResetPassword} />
        <Route path="/forgot-password" component={ForgotPassword} />
        <Route path="/success" component={OAuthSuccess} />
        <Route path="/failure" component={OAuthFailure} />
      </Route>

      <Route path="/:workspaceSlug">
        <Route path="/" component={WorkspaceHome} />
        <Route path="/settings" component={WorkspaceSettings} />
        <Route path="/hr" component={HumanResources} />

        <Route path="/workflows">
          <Route path="/" component={Workflows} />
          <Route path="/:workflowSlug" component={WorkflowBuilder} />
        </Route>

        <Route path="/forms">
          <Route path="/" component={Forms} />
          <Route path="/:formSlug" component={FormBuilder} />
        </Route>
      </Route>

      <Route path="*" component={NotFound} />
    </Router>
  );
}
