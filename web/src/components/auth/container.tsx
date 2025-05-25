import { children, JSXElement, Match, Show, Switch } from 'solid-js';

import { BrandLogo } from '@/components/ui/brandLogo';
import { LoginWithGithub, LoginWithGoogle } from '@/components/auth/oauthLoginButtons';
import { Transition } from 'solid-transition-group';

const bottomLinkClass = 'select-none text-sm hover:text-linkactive visited:text-linkvisited';

export type AuthType = 'login' | 'register' | 'forgotPassword' | 'resetPassword';

export function AuthContainer(props: { type: AuthType; children: JSXElement }) {
  const ch = children(() => props.children);

  return (
    <div class='w-full min-w-80 max-w-96 shadow-md border border-gray-100 rounded-lg p-6 relative px-6 pb-12 pt-[90px] bg-white'>
      <BrandLogo class='absolute -top-6 left-6' />
      <h2 class='absolute left-[132px] top-6 text-xl font-semibold'>
        {props.type === 'login' ? 'Login to Continue' : 'Register to get Started'}
      </h2>

      {ch()}

      <div class='flex flex-col items-center justify-center gap-1.5'>
        <Switch>
          <Match when={props.type === 'login'}>
            <a href='/auth/register' class={bottomLinkClass}>
              Don't have an account, Register here
            </a>

            <a href='/auth/forgot-password' class={bottomLinkClass}>
              Forgot Password?
            </a>
          </Match>

          <Match
            when={
              props.type === 'forgotPassword' ||
              props.type === 'resetPassword' ||
              props.type === 'register'
            }
          >
            <a href='/auth/login' class={bottomLinkClass}>
              Already have an account, Login here
            </a>
          </Match>
        </Switch>

        <Show when={props.type === 'login' || props.type === 'register'}>
          <p class='mt-1 text-gray-600 text-sm'>OR</p>
          <div class='w-full mt-2 flex flex-col gap-2'>
            <LoginWithGoogle />
            <LoginWithGithub />
          </div>
        </Show>
      </div>
    </div>
  );
}
