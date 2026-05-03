import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { ArrowLeft, Briefcase, Eye, EyeOff, User as UserIcon } from "lucide-react";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { MobileShell } from "@/components/MobileShell";
import { BrandLogo } from "@/components/BrandLogo";
import { useAuth, type SessionUser } from "@/context/AuthContext";
import { CATEGORIES } from "@/data/mockCategories";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const baseSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "El nombre debe tener al menos 2 caracteres")
    .max(60, "El nombre no puede superar 60 caracteres")
    .regex(/^[\p{L}\s'.-]+$/u, "El nombre solo puede contener letras y espacios"),
  email: z
    .string()
    .trim()
    .email("Email inválido")
    .max(255, "El email es demasiado largo"),
  phone: z
    .string()
    .trim()
    .min(6, "Teléfono demasiado corto")
    .max(20, "Teléfono demasiado largo")
    .regex(/^\+?[0-9\s-]+$/, "Teléfono inválido (solo números, espacios o -)"),
  password: z
    .string()
    .min(6, "La contraseña debe tener al menos 6 caracteres")
    .max(64, "La contraseña es demasiado larga")
    .regex(/[A-Za-z]/, "Debe contener al menos una letra")
    .regex(/[0-9]/, "Debe contener al menos un número"),
});

const proSchema = baseSchema.extend({
  trade: z.string().min(1, "Seleccioná tu oficio"),
  radius: z.number().int().min(1).max(50),
});

type Step = "type" | "form";
type Role = "cliente" | "profesional";
type FieldErrors = Partial<Record<"name" | "email" | "phone" | "password" | "trade", string>>;


export default function Register() {
  const { user, loading, register } = useAuth();
  const navigate = useNavigate();

  const [step, setStep] = useState<Step>("type");
  const [role, setRole] = useState<Role | null>(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [trade, setTrade] = useState("");
  const [radius, setRadius] = useState(5);
  const [errors, setErrors] = useState<FieldErrors>({});

  if (!loading && user) return <Navigate to="/home" replace />;

  const handleTypeSelect = (r: Role) => {
    setRole(r);
    setErrors({});
    setStep("form");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const schema = role === "profesional" ? proSchema : baseSchema;
    const result = schema.safeParse({
      name,
      email,
      phone,
      password,
      ...(role === "profesional" ? { trade, radius } : {}),
    });

    if (!result.success) {
      const fieldErrors: FieldErrors = {};
      for (const issue of result.error.issues) {
        const key = issue.path[0] as keyof FieldErrors;
        if (key && !fieldErrors[key]) fieldErrors[key] = issue.message;
      }
      setErrors(fieldErrors);
      toast.error("Revisá los campos marcados");
      return;
    }

    setErrors({});
    const data = result.data;
    const newUser: SessionUser = {
      name: data.name,
      email: data.email,
      phone: data.phone,
      role: role!,
      ...(role === "profesional"
        ? { trade: (data as z.infer<typeof proSchema>).trade, serviceRadiusKm: radius, premium: false }
        : {}),
    };

    register(newUser);
    toast.success("Cuenta creada");
    navigate("/home", { replace: true });
  };

  return (
    <MobileShell>
      <div className="px-6 pt-6">
        <button
          onClick={() => (step === "form" ? setStep("type") : navigate("/"))}
          className="text-muted-foreground flex items-center gap-1 text-sm mb-6"
          aria-label="Volver"
        >
          <ArrowLeft className="h-4 w-4" /> Volver
        </button>
        <BrandLogo size="sm" />
      </div>

      <div className="flex-1 px-6 pt-8 pb-10 flex flex-col">
        {step === "type" && (
          <>
            <h1 className="text-2xl font-bold mb-1">Crear cuenta</h1>
            <p className="text-muted-foreground mb-8">¿Cómo querés usar Publicate?</p>

            <div className="space-y-4">
              <RoleCard
                icon={<UserIcon className="h-6 w-6" />}
                title="Soy Cliente"
                description="Quiero contratar profesionales para distintos trabajos."
                onClick={() => handleTypeSelect("cliente")}
              />
              <RoleCard
                icon={<Briefcase className="h-6 w-6" />}
                title="Soy Profesional"
                description="Ofrezco mis servicios y quiero recibir solicitudes."
                onClick={() => handleTypeSelect("profesional")}
              />
            </div>

            <p className="text-center text-sm text-muted-foreground mt-auto pt-8">
              ¿Ya tenés cuenta?{" "}
              <Link to="/login" className="text-primary font-semibold">
                Iniciá sesión
              </Link>
            </p>
          </>
        )}

        {step === "form" && (
          <form onSubmit={handleSubmit} className="space-y-4 flex-1 flex flex-col">
            <div>
              <h1 className="text-2xl font-bold mb-1">
                {role === "cliente" ? "Datos personales" : "Datos profesionales"}
              </h1>
              <p className="text-muted-foreground">Completá tu información para empezar.</p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="name">Nombre completo</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                maxLength={60}
                aria-invalid={!!errors.name}
                className="h-12 rounded-xl"
              />
              {errors.name && <p className="text-xs text-destructive">{errors.name}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                maxLength={255}
                aria-invalid={!!errors.email}
                className="h-12 rounded-xl"
              />
              {errors.email && <p className="text-xs text-destructive">{errors.email}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Teléfono</Label>
              <Input
                id="phone"
                type="tel"
                inputMode="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                maxLength={20}
                aria-invalid={!!errors.phone}
                className="h-12 rounded-xl"
              />
              {errors.phone && <p className="text-xs text-destructive">{errors.phone}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Contraseña</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  maxLength={64}
                  aria-invalid={!!errors.password}
                  className="h-12 rounded-xl pr-12"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground p-1"
                  aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
              {errors.password ? (
                <p className="text-xs text-destructive">{errors.password}</p>
              ) : (
                <p className="text-xs text-muted-foreground">Mínimo 6 caracteres, con letras y números.</p>
              )}
            </div>

            {role === "profesional" && (
              <>
                <div className="space-y-2">
                  <Label>Oficio / Rubro</Label>
                  <Select value={trade} onValueChange={setTrade}>
                    <SelectTrigger className="h-12 rounded-xl" aria-invalid={!!errors.trade}>
                      <SelectValue placeholder="Seleccioná tu oficio" />
                    </SelectTrigger>
                    <SelectContent>
                      {CATEGORIES.map((c) => (
                        <SelectItem key={c.id} value={c.id}>
                          {c.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.trade && <p className="text-xs text-destructive">{errors.trade}</p>}
                </div>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Label>Radio de atención</Label>
                    <span className="text-sm font-semibold text-primary">{radius} km</span>
                  </div>
                  <Slider
                    min={1}
                    max={50}
                    step={1}
                    value={[radius]}
                    onValueChange={(v) => setRadius(v[0])}
                  />
                </div>
              </>
            )}

            <div className="mt-auto pt-4">
              <Button type="submit" size="lg" className="w-full h-12 text-base rounded-xl">
                Crear cuenta
              </Button>
            </div>
          </form>
        )}
      </div>
    </MobileShell>
  );
}


function RoleCard({
  icon,
  title,
  description,
  onClick,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "w-full text-left rounded-2xl border border-border bg-card p-5 flex items-start gap-4",
        "hover:border-primary hover:shadow-soft transition-all"
      )}
    >
      <div className="h-12 w-12 rounded-xl bg-primary-soft text-primary flex items-center justify-center shrink-0">
        {icon}
      </div>
      <div>
        <p className="font-semibold text-foreground">{title}</p>
        <p className="text-sm text-muted-foreground mt-1">{description}</p>
      </div>
    </button>
  );
}
