import { cn } from "@/lib/utils";

function Skeleton({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "animate-pulse rounded-2xl bg-white/10 dark:bg-white/[0.05] backdrop-blur-md",
        className
      )}
      {...props}
    />
  );
}

export { Skeleton };
