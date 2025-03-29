import { createSignal } from 'solid-js';
import { createForm } from '@tanstack/solid-form';

import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { AuthType } from '@/components/auth/container';

export function ForgotResetPassword(props: { type: Extract<AuthType, 'forgotPassword' | 'resetPassword'> }) {
  const [loading, setLoading] = createSignal(false);

  const form = createForm(() => ({
    defaultValues: { email: '' },
    onSubmit: async ({ value }) => {
      setLoading(true);
      // Simulate an API call
      console.log(value);
      setLoading(false);
    },
  }));

  function handleSubmit(e: SubmitEvent) {
    e.preventDefault();
    e.stopPropagation();
    form.handleSubmit();
  }

  return (
    <form onSubmit={handleSubmit} class='flex flex-col gap-4 mb-4'>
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

      <Button disabled={loading()} type='submit'>
        {props.type === 'forgotPassword' ? '' : ''}
      </Button>
    </form>
  );
}
