import { useParams } from "@solidjs/router";

import { cn } from "@/utils/style";

export type BrandLogoProps = {
  class?: string;
  imgClass?: string;
};

export function BrandLogo(props: BrandLogoProps) {
  return (
    <div class={cn("flex items-center justify-center", props.class)}>
      <img
        alt="Bizmate Logo"
        src="/logos/bizmate.png"
        class={cn("h-24 w-24 rounded-lg", props.imgClass)}
        style={{ "view-transition-name": "brandLogoImage" }}
      />
    </div>
  );
}

export function AppLogo() {
  const params = useParams<{ workspaceSlug?: string }>();

  return (
    <a href={params.workspaceSlug ? `/${params.workspaceSlug}` : "/"} class="flex items-center gap-2 select-none">
      <BrandLogo imgClass="h-7 w-7" />
      <div class="hidden sm:block text-lg font-semibold">Bizmate</div>
    </a>
  );
}
