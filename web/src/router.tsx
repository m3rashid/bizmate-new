import { lazy } from 'solid-js';
import { Route, Router } from '@solidjs/router';

const Home = lazy(() => import('@/routes/home'));

// Auth routes
const Login = lazy(() => import('@/routes/auth/login'));
const Register = lazy(() => import('@/routes/auth/register'));
const ResetPassword = lazy(() => import('@/routes/auth/reset-password'));
const ForgotPassword = lazy(() => import('@/routes/auth/forgot-password'));
const OAuthSuccess = lazy(() => import('@/routes/auth/success'));
const OAuthFailure = lazy(() => import('@/routes/auth/failure'));

// App routes
const AppWrapper = lazy(() => import('@/routes/workspace/wrapper'));

// Workspace routes
const WorkspaceHome = lazy(() => import('@/routes/workspace/workspace/home'));
const WorkspaceIdWrapper = lazy(() => import('@/routes/workspace/workspace/wrapper'));

const NotFound = lazy(() => import('@/routes/notFound'));

export function AppRouter() {
  return (
    <Router>
      <Route path='/' component={Home} />

      <Route path='/auth'>
        <Route path='/login' component={Login} />
        <Route path='/register' component={Register} />
        <Route path='/reset-password' component={ResetPassword} />
        <Route path='/forgot-password' component={ForgotPassword} />
        <Route path='/success' component={OAuthSuccess} />
        <Route path='/failure' component={OAuthFailure} />
      </Route>

      <Route path='/workspace' component={AppWrapper}>
        <Route path='/:workspaceSlug' component={WorkspaceIdWrapper}>
          <Route path='/' component={WorkspaceHome} />
        </Route>
      </Route>

      <Route path='*' component={NotFound} />
    </Router>
  );
}
