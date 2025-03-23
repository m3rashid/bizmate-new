import { Match, Show, Switch } from 'solid-js';
import { createForm } from '@tanstack/solid-form';
import { Link, useNavigate } from '@tanstack/solid-router';

import { loginUser, registerUser } from '@/stores/auth';

export function AuthForm(props: { type: 'login' | 'register'; next: string }) {
  const navigate = useNavigate();

  const form = createForm(() => ({
    defaultValues: { email: '', password: '', name: '' },
    onSubmit: async ({ value }) => {
      const success =
        props.type === 'login'
          ? await loginUser(value.email, value.password)
          : await registerUser(value.email, value.password, value.name);

      if (success) {
        navigate({ to: props.next, replace: true });
      }
    },
  }));

  function handleSubmit(e: SubmitEvent) {
    e.preventDefault();
    e.stopPropagation();
    form.handleSubmit();
  }

  return (
    <div class='min-w-80 shadow-md border border-gray-100  rounded-lg p-6'>
      <form onSubmit={handleSubmit} class='flex flex-col gap-4'>
        <Show when={props.type === 'register'}>
          <div class='flex flex-col'>
            <form.Field
              name='name'
              validators={{
                onSubmit: ({ value }) => (value ? undefined : 'Name is required'),
              }}
            >
              {(field) => (
                <>
                  <label for='name'>Name</label>
                  <input
                    id='name'
                    type='name'
                    name={field().name}
                    value={field().state.value}
                    onBlur={field().handleBlur}
                    onInput={(e) => field().handleChange(e.target.value)}
                    class='border'
                  />
                  {field().state.meta.errors ? <em role='alert'>{field().state.meta.errors.join(', ')}</em> : null}
                </>
              )}
            </form.Field>
          </div>
        </Show>

        <div class='flex flex-col'>
          <form.Field
            name='email'
            validators={{
              onSubmit: ({ value }) => (value ? undefined : 'Email is required'),
            }}
          >
            {(field) => (
              <>
                <label for='email'>Email</label>
                <input
                  id='email'
                  type='email'
                  name={field().name}
                  value={field().state.value}
                  onBlur={field().handleBlur}
                  onInput={(e) => field().handleChange(e.target.value)}
                  class='border'
                />
                {field().state.meta.errors ? <em role='alert'>{field().state.meta.errors.join(', ')}</em> : null}
              </>
            )}
          </form.Field>
        </div>

        <div class='flex flex-col'>
          <form.Field
            name='password'
            validators={{
              onSubmit: ({ value }) => (value ? undefined : 'Password is required'),
            }}
          >
            {(field) => (
              <>
                <label for='password'>Password</label>
                <input
                  id='password'
                  type='password'
                  name={field().name}
                  value={field().state.value}
                  onBlur={field().handleBlur}
                  onInput={(e) => field().handleChange(e.target.value)}
                  class='border'
                />
                {field().state.meta.errors ? <em role='alert'>{field().state.meta.errors.join(', ')}</em> : null}
              </>
            )}
          </form.Field>
        </div>
        <button type='submit'>{props.type === 'login' ? 'Login' : 'Register'}</button>
      </form>

      <Switch>
        <Match when={props.type === 'login'}>
          <Link to='/auth/register'>Don't have an account, Register here</Link>
        </Match>
        <Match when={props.type === 'register'}>
          <Link to='/auth/login'>Already have an account, Login here</Link>
        </Match>
      </Switch>
    </div>
  );
}
