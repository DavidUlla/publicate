import { cn } from "@/lib/utils";
import { APP_NAME } from "@/lib/constants";

type Props = {
  size?: "sm" | "md" | "lg";
  className?: string;
};

export function BrandLogo({ size = "md", className }: Props) {
  const dims = {
    sm: { box: "h-9 w-9", text: "text-xl", dot: "text-base" },
    md: { box: "h-14 w-14", text: "text-3xl", dot: "text-2xl" },
    lg: { box: "h-20 w-20", text: "text-4xl", dot: "text-3xl" },
  }[size];

  return (
    <div className={cn("flex items-center gap-3", className)}>
      <div
        className={cn(
          "rounded-2xl flex items-center justify-center text-primary-foreground font-bold shadow-soft",
          dims.box,
          dims.text
        )}
        style={{ background: "var(--gradient-brand)" }}
        aria-hidden
      >
        P
      </div>
      <span className={cn("font-bold tracking-tight text-foreground", dims.text)}>
        {APP_NAME}
        <span className="text-primary">.</span>
      </span>
    </div>
  );
}
