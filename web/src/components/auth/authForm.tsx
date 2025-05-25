import { safeParse } from 'valibot';
import { toast } from 'solid-sonner';
import Eye from 'lucide-solid/icons/eye';
import { createSignal, Show } from 'solid-js';
import { useNavigate } from '@solidjs/router';
import EyeClosed from 'lucide-solid/icons/eye-closed';

import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { AuthType } from '@/components/auth/container';
import { loginUser, registerUser } from '@/stores/auth';
import { formatValidationIssues } from '@/utils/validator';
import { LoginData, loginSchema, RegisterData, registerSchema } from '@/components/auth/validators';

export function AuthForm(props: { type: Extract<AuthType, 'login' | 'register'>; next: string }) {
  const navigate = useNavigate();
  const [loading, setLoading] = createSignal(false);
  const [showPassword, setShowPassword] = createSignal(false);
  const [errors, setErrors] =
    createSignal<Partial<(typeof props)['type'] extends 'login' ? LoginData : RegisterData>>();

  async function handleSubmit(e: SubmitEvent) {
    e.preventDefault();
    e.stopPropagation();

    try {
      setLoading(true);
      const formValues = Object.fromEntries(new FormData(e.target as HTMLFormElement).entries());

      const res = safeParse(props.type === 'login' ? loginSchema : registerSchema, formValues);
      if (!res.success) {
        const issues = formatValidationIssues(res.issues);
        if (issues) setErrors(issues as any);
        toast.warning('Invalid values', { description: 'Please resolve the issues' });
        return;
      }

      const success =
        props.type === 'login'
          ? await loginUser(res.output.email, res.output.password)
          : await registerUser(res.output.email, res.output.password, (res.output as any).name);

      if (success) {
        props.type === 'login'
          ? toast.success('Welcome', { description: 'You are logged in' })
          : toast.success('You account was created');
        navigate(props.next, { replace: true });
      }
    } catch (err: any) {
      props.type === 'login'
        ? toast.error('Could not log you in', { description: 'Please try again later' })
        : toast.error('Could not create your account', { description: 'Please try again later' });
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} class='flex flex-col gap-4 mb-4'>
      <Show when={props.type === 'register'}>
        <Input
          type='text'
          name='name'
          label='Name'
          placeholder='John Doe'
          errorText={errors()?.name}
        />
      </Show>

      <Input
        type='email'
        name='email'
        label='Email'
        errorText={errors()?.email}
        placeholder='johndoe@bizmate.com'
      />

      <Input
        name='password'
        label='Password'
        placeholder='Shhhh....'
        errorText={errors()?.password}
        type={showPassword() ? 'text' : 'password'}
        iconAfter={
          <div class='cursor-pointer text-gray-600 hover:text-black'>
            {showPassword() ? (
              <Eye onClick={() => setShowPassword(false)} />
            ) : (
              <EyeClosed onClick={() => setShowPassword(true)} />
            )}
          </div>
        }
      />

      <Button disabled={loading()} type='submit'>
        {props.type === 'login' ? 'Login' : 'Register'}
      </Button>
    </form>
  );
}
