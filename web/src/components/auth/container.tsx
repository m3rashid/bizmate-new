import { useSearch } from "@tanstack/react-router";
import type { ComponentProps, PropsWithChildren } from "react";

import { cn } from "@/lib/utils";
import { baseUrl } from "@/api/base";
import { BrandLogo } from "@/components/layout/logo";

function Link(props: Readonly<ComponentProps<"a">>) {
  return (
    <a
      {...props}
      className={cn(
        "flex-1 flex items-center justify-center gap-2 ring-2 ring-transparent bg-accent hover:ring-primary/20 px-4 py-1.5 rounded-lg text-base",
      )}
    >
      {props.children}
    </a>
  );
}

function LoginWithGoogle() {
  const search = useSearch({ from: "/auth" });

  return (
    <Link href={`${baseUrl}/api/auth/google/oauth-flow?next=${search.next}`}>
      <img alt="Google Logo" src="/logos/google.png" className="size-6" />
      <span className="text-sm font-medium">Continue With Google</span>
    </Link>
  );
}

function LoginWithGithub() {
  const search = useSearch({ from: "/auth" });

  return (
    <Link href={`${baseUrl}/api/auth/github/oauth-flow?next=${search.next}`}>
      <img alt="Github Logo" src="/logos/github.png" className="size-6" />
      <span className="text-sm font-medium">Continue With Github</span>
    </Link>
  );
}

export type AuthType = "login" | "register" | "forgotPassword" | "resetPassword";

const bottomLinkClass = "select-none text-sm hover:text-primary/50";

const headings: Record<AuthType, string> = {
  login: "Login to Continue",
  register: "Register to get Started",
  forgotPassword: "Forgot Password",
  resetPassword: "Reset Password",
};

export function AuthContainer(props: Readonly<PropsWithChildren<{ type: AuthType }>>) {
  return (
    <div className="w-full min-w-80 max-w-96 border border-border rounded-lg p-6 relative px-6 pb-12 pt-[90px] bg-primary/5">
      <BrandLogo className="absolute -top-6 left-6" />
      <h2 className="absolute left-[132px] top-6 text-xl font-semibold">{headings[props.type]}</h2>

      {props.children}

      <div className="flex flex-col items-center justify-center gap-1.5">
        {props.type === "login" ? (
          <>
            <a href="/auth/register" className={bottomLinkClass}>
              Don't have an account, Register here
            </a>

            <a href="/auth/forgot-password" className={bottomLinkClass}>
              Forgot Password?
            </a>
          </>
        ) : (
          <a href="/auth/login" className={bottomLinkClass}>
            Already have an account, Login here
          </a>
        )}

        {props.type === "login" || props.type === "register" ? (
          <>
            <p className="mt-1 text-primary/50 text-xs">OR</p>
            <div className="w-full mt-2 flex flex-col gap-2">
              <LoginWithGoogle />
              <LoginWithGithub />
            </div>
          </>
        ) : null}
      </div>
    </div>
  );
}
