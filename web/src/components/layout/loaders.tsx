import { cn } from "@/lib/utils";

export type LoaderProps = {
  className?: string;
};

export function PingLoader(props: Readonly<LoaderProps>) {
  return (
    <div
      className={cn(
        "flex h-4 w-4 animate-ping items-center justify-center rounded-full border-4 border-primaryLight bg-primary",
        props.className,
      )}
    />
  );
}

export function LogoLoader(props: Readonly<LoaderProps>) {
  return (
    <img
      height={80}
      width={80}
      alt="Loading icon"
      src="/logos/bizmate.png"
      className={cn("h-20 w-20 animate-bounce", props.className)}
    />
  );
}

export function PageLoader(props: Readonly<LoaderProps>) {
  return (
    <div className="flex h-full min-h-[800px] items-center justify-center">
      <LogoLoader {...props} />
    </div>
  );
}

export function SkeletonTable(props: Readonly<{ contentLength?: number }>) {
  return (
    <div className="animate-pulse">
      <div className="mb-4 flex justify-between">
        {Array(2).map((_, index) => (
          <div key={index} className="h-12 w-1/4 rounded bg-skeletonDark" />
        ))}
      </div>

      <div className="mb-1 bg-skeletonDark p-6"></div>
      {Array(props.contentLength ?? 10).map((_, index) => (
        <div key={index} className="mb-1 bg-skeletonLight py-5" />
      ))}
    </div>
  );
}

export function SkeletonCardList(props: Readonly<{ contentLength?: number }>) {
  return (
    <div className="animate-pulse">
      <div className="mb-4 flex justify-between">
        {Array(2).map((_, index) => (
          <div key={index} className="h-12 w-1/4 rounded bg-skeletonDark" />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {Array(props.contentLength ?? 10).map((_, index) => (
          <div key={index} className="mb-1 h-16 rounded-lg bg-skeletonLight py-5 sm:h-24 md:h-28" />
        ))}
      </div>
    </div>
  );
}
