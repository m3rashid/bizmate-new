import { AuthForm } from '@/components/auth/form';

export default function Login() {
  const search = { next: '/' }; // TODO: parse query string

  return (
    <div class='flex items-center justify-center h-screen'>
      <AuthForm next={(search as any).next || '/'} type='login' />
    </div>
  );
}
