import { Route, Router } from '@solidjs/router';
import { lazy } from 'solid-js';

const Home = lazy(() => import('./routes/home'));

// Auth routes
const Login = lazy(() => import('./routes/auth/login'));
const Register = lazy(() => import('./routes/auth/register'));

// App routes
const AppWrapper = lazy(() => import('./routes/app/wrapper'));

// Workspace routes
const WorkspaceIdWrapper = lazy(() => import('./routes/app/workspace/wrapper'));
const WorkspaceHome = lazy(() => import('./routes/app/workspace/home'));
const ChooseWorkspace = lazy(() => import('./routes/app/choose-workspace'));

export function AppRouter() {
  return (
    <Router>
      <Route path='/' component={Home} />

      <Route path='/auth'>
        <Route path='/login' component={Login} />
        <Route path='/register' component={Register} />
      </Route>

      <Route path='/app' component={AppWrapper}>
        <Route path='/choose-workspace' component={ChooseWorkspace} />

        <Route path='/:workspaceId' component={WorkspaceIdWrapper}>
          <Route path='/' component={WorkspaceHome} />
        </Route>
      </Route>
    </Router>
  );
}
