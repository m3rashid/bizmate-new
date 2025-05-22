import { baseUrl } from '@/api/base';
import { Link } from '@/components/ui/extras';

const linkClass =
  'flex-1 flex items-center justify-center gap-2 border-2 border-gray-200 px-4 py-1.5 rounded-lg text-base';

export function LoginWithGoogle() {
  return (
    <Link href={`${baseUrl}/api/auth/google/oauth-flow`} class={linkClass}>
      <img src='/logos/google.png' class='size-6' />
      <span class='text-sm font-medium'>Continue With Google</span>
    </Link>
  );
}

export function LoginWithGithub() {
  return (
    <Link href={`${baseUrl}/api/auth/github/oauth-flow`} class={linkClass}>
      <img src='/logos/github.png' class='size-6' />
      <span class='text-sm font-medium'>Continue With Github</span>
    </Link>
  );
}
