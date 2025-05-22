import { createSignal } from 'solid-js';

import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { AuthType } from '@/components/auth/container';

export function ForgotResetPassword(props: {
  type: Extract<AuthType, 'forgotPassword' | 'resetPassword'>;
}) {
  const [loading, setLoading] = createSignal(false);

  function handleSubmit(e: SubmitEvent) {
    e.preventDefault();
    e.stopPropagation();

    try {
      setLoading(true);
      const values = Object.fromEntries(new FormData(e.target as HTMLFormElement).entries());
      console.log(values);
    } catch (err: any) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} class='flex flex-col gap-4 mb-4'>
      <Input type='email' label='Email' name='email' />

      <Button disabled={loading()} type='submit'>
        {props.type === 'forgotPassword' ? 'Forgot Password' : 'Reset Password'}
      </Button>
    </form>
  );
}
