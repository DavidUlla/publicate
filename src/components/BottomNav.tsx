import { Home, Briefcase, MessageCircle, User } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { useAuth } from "@/context/AuthContext";

type Tab = "home" | "jobs" | "messages" | "profile";

type Props = {
  active: Tab;
};

const items: { id: Tab; label: string; icon: typeof Home }[] = [
  { id: "home", label: "Inicio", icon: Home },
  { id: "jobs", label: "Solicitudes", icon: Briefcase },
  { id: "messages", label: "Mensajes", icon: MessageCircle },
  { id: "profile", label: "Perfil", icon: User },
];

export function BottomNav({ active }: Props) {
  const navigate = useNavigate();
  const { user } = useAuth();

  const handleClick = (id: Tab, label: string) => {
    if (id === active) return;
    if (id === "home") return navigate("/home");
    if (id === "jobs") {
      if (user?.role === "profesional") return navigate("/bandeja");
      return toast("Próximamente", { description: "Tus solicitudes en próximas versiones." });
    }
    toast("Próximamente", { description: `${label} estará disponible en próximas versiones.` });
  };

  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] bg-background border-t border-border z-30">
      <ul className="flex items-stretch justify-around h-16">
        {items.map(({ id, label, icon: Icon }) => {
          const isActive = id === active;
          return (
            <li key={id} className="flex-1">
              <button
                type="button"
                onClick={() => handleClick(id, label)}
                className={cn(
                  "w-full h-full flex flex-col items-center justify-center gap-1 text-xs transition-colors",
                  isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
                )}
                aria-current={isActive ? "page" : undefined}
              >
                <Icon className={cn("h-5 w-5", isActive && "stroke-[2.5]")} />
                <span className={cn("text-[11px]", isActive && "font-semibold")}>{label}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
