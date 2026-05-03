import { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Props = {
  children: ReactNode;
  className?: string;
  withBottomNav?: boolean;
};

/**
 * Contenedor mobile-first centrado. Mantiene una sensación de app
 * incluso en pantallas grandes (ancho máx ~430px).
 */
export function MobileShell({ children, className, withBottomNav }: Props) {
  return (
    <div className="min-h-full w-full bg-muted flex justify-center">
      <div
        className={cn(
          "relative w-full max-w-[430px] min-h-screen bg-background shadow-card flex flex-col",
          withBottomNav && "pb-20",
          className
        )}
      >
        {children}
      </div>
    </div>
  );
}
