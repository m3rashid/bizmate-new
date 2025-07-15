import { Link, useParams } from "@tanstack/react-router";

import { cn } from "@/lib/utils";

export type BrandLogoProps = {
  className?: string;
  imgClassName?: string;
};

export function BrandLogo(props: Readonly<BrandLogoProps>) {
  return (
    <div className={cn("flex items-center justify-center", props.className)}>
      <img
        alt="Bizmate Logo"
        src="/logos/bizmate.png"
        className={cn("h-24 w-24 rounded-lg", props.imgClassName)}
        style={{ viewTransitionName: "brandLogoImage" }}
      />
    </div>
  );
}

export function AppLogo() {
  const params = useParams({ from: "" as any }); // TODO: fix type

  return (
    <Link
      className="flex items-center gap-2 select-none"
      to={(params.workspaceSlug ? `/${params.workspaceSlug}` : "/") as any} // TODO: fix type
    >
      <BrandLogo imgClassName="h-7 w-7" />
      <div className="block text-lg font-semibold">Bizmate</div>
    </Link>
  );
}
