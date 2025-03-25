import { Match, Show, Switch } from 'solid-js';
import { createForm } from '@tanstack/solid-form';
import { Link, useNavigate } from '@tanstack/solid-router';

import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { BrandLogo } from '@/components/ui/brandLogo';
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
    <div class='w-full min-w-80 max-w-96 shadow-md border border-gray-100 rounded-lg p-6 relative px-6 pb-12 pt-[90px] bg-white'>
      <BrandLogo class='absolute -top-6 left-6' />
      <h2 class='absolute left-[132px] top-6 text-xl font-semibold'>
        {props.type === 'login' ? 'Login to Continue' : 'Register to get Started'}
      </h2>

      <form onSubmit={handleSubmit} class='flex flex-col gap-4 mb-4'>
        <Show when={props.type === 'register'}>
          <div class='flex flex-col'>
            <form.Field
              name='name'
              validators={{
                onSubmit: ({ value }) => (value ? undefined : 'Name is required'),
              }}
            >
              {(field) => (
                <Input
                  type='text'
                  label='Name'
                  name={field().name}
                  value={field().state.value}
                  onBlur={field().handleBlur}
                  onInput={(e) => field().handleChange(e.target.value)}
                  {...(field().state.meta.errors ? { errorText: field().state.meta.errors.join(', ') } : {})}
                />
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
              <Input
                type='email'
                label='Email'
                name={field().name}
                value={field().state.value}
                onBlur={field().handleBlur}
                onInput={(e) => field().handleChange(e.target.value)}
                {...(field().state.meta.errors ? { errorText: field().state.meta.errors.join(', ') } : {})}
              />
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
              <Input
                type='password'
                label='Password'
                name={field().name}
                value={field().state.value}
                onBlur={field().handleBlur}
                onInput={(e) => field().handleChange(e.target.value)}
                {...(field().state.meta.errors ? { errorText: field().state.meta.errors.join(', ') } : {})}
              />
            )}
          </form.Field>
        </div>

        <Button type='submit'>{props.type === 'login' ? 'Login' : 'Register'}</Button>
      </form>

      <div class='flex items-center justify-center'>
        <Switch>
          <Match when={props.type === 'login'}>
            <Link to='/auth/register' class='text-sm hover:text-linkunvisited'>
              Don't have an account, Register here
            </Link>
          </Match>
          <Match when={props.type === 'register'}>
            <Link to='/auth/login' class='text-sm hover:text-linkunvisited'>
              Already have an account, Login here
            </Link>
          </Match>
        </Switch>
      </div>
    </div>
  );
}
