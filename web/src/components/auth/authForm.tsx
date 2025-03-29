import { createSignal, Show } from 'solid-js';
import { Eye, EyeClosed } from 'lucide-solid';
import { useNavigate } from '@solidjs/router';
import { createForm } from '@tanstack/solid-form';

import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { AuthType } from '@/components/auth/container';
import { loginUser, registerUser } from '@/stores/auth';

export function AuthForm(props: { type: Extract<AuthType, 'login' | 'register'>; next: string }) {
  const navigate = useNavigate();
  const [loading, setLoading] = createSignal(false);
  const [showPassword, setShowPassword] = createSignal(false);

  const form = createForm(() => ({
    defaultValues: { email: '', password: '', name: '' },
    onSubmit: async ({ value }) => {
      setLoading(true);
      const success =
        props.type === 'login'
          ? await loginUser(value.email, value.password)
          : await registerUser(value.email, value.password, value.name);

      setLoading(false);
      if (success) {
        navigate(props.next, { replace: true });
      }
    },
  }));

  function handleSubmit(e: SubmitEvent) {
    e.preventDefault();
    e.stopPropagation();
    form.handleSubmit();
  }

  return (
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

      <div class='flex items-end gap-2'>
        <form.Field
          name='password'
          validators={{
            onSubmit: ({ value }) => (value ? undefined : 'Password is required'),
          }}
        >
          {(field) => (
            <Input
              label='Password'
              name={field().name}
              value={field().state.value}
              onBlur={field().handleBlur}
              type={showPassword() ? 'text' : 'password'}
              onInput={(e) => field().handleChange(e.target.value)}
              {...(field().state.meta.errors ? { errorText: field().state.meta.errors.join(', ') } : {})}
            />
          )}
        </form.Field>

        <div class='mb-1.5 cursor-pointer text-gray-600 hover:text-black'>
          {showPassword() ? (
            <Eye onClick={() => setShowPassword(false)} />
          ) : (
            <EyeClosed onClick={() => setShowPassword(true)} />
          )}
        </div>
      </div>

      <Button disabled={loading()} type='submit'>
        {props.type === 'login' ? 'Login' : 'Register'}
      </Button>
    </form>
  );
}
