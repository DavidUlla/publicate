import { Navigate, useNavigate } from "react-router-dom";
import { MapPin, Clock, Inbox } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { es } from "date-fns/locale";
import { MobileShell } from "@/components/MobileShell";
import { PageHeader } from "@/components/PageHeader";
import { BottomNav } from "@/components/BottomNav";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/context/AuthContext";
import { useRequests } from "@/context/RequestsContext";
import { CATEGORIES } from "@/data/mockCategories";
import type { JobRequest, RequestUrgency } from "@/data/mockRequests";
import { cn } from "@/lib/utils";

const urgencyStyle: Record<RequestUrgency, string> = {
  baja: "bg-muted text-muted-foreground",
  media: "bg-primary-soft text-primary",
  alta: "bg-destructive/10 text-destructive",
};

export default function Inbox_() {
  const { user, loading } = useAuth();
  const { requests } = useRequests();
  const navigate = useNavigate();

  if (loading) return null;
  if (!user) return <Navigate to="/login" replace />;
  if (user.role !== "profesional") return <Navigate to="/home" replace />;

  const list = user.trade
    ? requests.filter((r) => r.category === user.trade).sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt))
    : [];

  return (
    <MobileShell withBottomNav>
      <PageHeader title="Bandeja de solicitudes" subtitle={`Oficio: ${CATEGORIES.find((c) => c.id === user.trade)?.name ?? "—"}`} onBack={() => navigate("/home")} />

      <main className="flex-1 px-5 py-5">
        {list.length === 0 ? (
          <EmptyState />
        ) : (
          <ul className="space-y-3">
            {list.map((r) => (
              <li key={r.id}>
                <RequestCard req={r} onClick={() => navigate(`/solicitud/${r.id}`)} />
              </li>
            ))}
          </ul>
        )}
      </main>

      <BottomNav active="jobs" />
    </MobileShell>
  );
}

function RequestCard({ req, onClick }: { req: JobRequest; onClick: () => void }) {
  const created = formatDistanceToNow(new Date(req.createdAt), { addSuffix: true, locale: es });
  return (
    <button type="button" onClick={onClick} className="w-full text-left rounded-2xl bg-card border border-border p-4 shadow-card hover:border-primary hover:shadow-soft transition-all">
      <div className="flex items-start justify-between gap-2">
        <p className="font-semibold text-foreground line-clamp-1">{req.title}</p>
        <span className={cn("text-[10px] uppercase font-bold tracking-wide px-2 py-0.5 rounded-full shrink-0", urgencyStyle[req.urgency])}>{req.urgency}</span>
      </div>
      <p className="text-sm text-muted-foreground line-clamp-2 mt-1">{req.description}</p>
      <div className="flex items-center gap-3 text-xs text-muted-foreground mt-3">
        <span className="flex items-center gap-1"><MapPin className="h-3 w-3" />{req.location}</span>
        <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{created}</span>
      </div>
      {req.status !== "pendiente" && (
        <Badge variant="secondary" className="mt-2 capitalize">{req.status}</Badge>
      )}
    </button>
  );
}

function EmptyState() {
  return (
    <div className="text-center py-16 px-4">
      <div className="h-16 w-16 mx-auto rounded-full bg-primary-soft flex items-center justify-center text-primary mb-4">
        <Inbox className="h-8 w-8" />
      </div>
      <h3 className="font-semibold mb-1">Sin solicitudes por ahora</h3>
      <p className="text-sm text-muted-foreground">Cuando alguien publique un trabajo de tu oficio, va a aparecer acá.</p>
    </div>
  );
}
