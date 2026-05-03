import { ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronLeft } from "lucide-react";

type Props = {
  title: string;
  subtitle?: string;
  onBack?: () => void;
  right?: ReactNode;
};

export function PageHeader({ title, subtitle, onBack, right }: Props) {
  const navigate = useNavigate();
  const handleBack = onBack ?? (() => navigate(-1));

  return (
    <header
      className="px-5 pt-6 pb-5 text-primary-foreground rounded-b-3xl"
      style={{ background: "var(--gradient-brand)" }}
    >
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={handleBack}
          aria-label="Volver"
          className="h-9 w-9 -ml-2 rounded-full hover:bg-white/15 flex items-center justify-center transition-colors"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <div className="flex-1 min-w-0">
          <h1 className="text-lg font-semibold leading-tight truncate">{title}</h1>
          {subtitle && <p className="text-xs opacity-90 truncate">{subtitle}</p>}
        </div>
        {right}
      </div>
    </header>
  );
}
