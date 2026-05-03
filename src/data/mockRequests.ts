export type RequestUrgency = "baja" | "media" | "alta";
export type RequestStatus = "pendiente" | "aceptada" | "rechazada";

export type JobRequest = {
  id: string;
  category: string; // category id
  title: string;
  description: string;
  location: string;
  date: string; // ISO yyyy-mm-dd
  urgency: RequestUrgency;
  clientName: string;
  createdAt: string; // ISO datetime
  status: RequestStatus;
};

const today = new Date();
const inDays = (d: number) => {
  const x = new Date(today);
  x.setDate(x.getDate() + d);
  return x.toISOString().slice(0, 10);
};
const hoursAgo = (h: number) => {
  const x = new Date(today);
  x.setHours(x.getHours() - h);
  return x.toISOString();
};

export const SEED_REQUESTS: JobRequest[] = [
  { id: "r1", category: "electricista", title: "Cambiar tablero eléctrico", description: "Necesito cambiar el tablero principal del depto, tiene térmicas viejas.", location: "Palermo, CABA", date: inDays(2), urgency: "alta", clientName: "Lucía F.", createdAt: hoursAgo(2), status: "pendiente" },
  { id: "r2", category: "pintor", title: "Pintar living y comedor", description: "Departamento de 60m², paredes blancas, dos manos.", location: "Belgrano, CABA", date: inDays(7), urgency: "media", clientName: "Esteban M.", createdAt: hoursAgo(8), status: "pendiente" },
  { id: "r3", category: "carpintero", title: "Reparar puerta de placard", description: "Se salió de la guía corrediza, necesita ajuste.", location: "Caballito, CABA", date: inDays(3), urgency: "baja", clientName: "Romina S.", createdAt: hoursAgo(20), status: "pendiente" },
  { id: "r4", category: "profesor", title: "Clases de matemática", description: "Apoyo para alumno de 2do año secundario, 2 veces por semana.", location: "Villa Crespo, CABA", date: inDays(1), urgency: "media", clientName: "Daniela R.", createdAt: hoursAgo(30), status: "pendiente" },
  { id: "r5", category: "paseador", title: "Paseo diario perro mediano", description: "Labrador joven, lunes a viernes 1h.", location: "Recoleta, CABA", date: inDays(5), urgency: "baja", clientName: "Juan P.", createdAt: hoursAgo(48), status: "pendiente" },
  { id: "r6", category: "maquillador", title: "Maquillaje para casamiento", description: "Novia + 2 invitadas, evento de tarde.", location: "Núñez, CABA", date: inDays(20), urgency: "media", clientName: "Camila T.", createdAt: hoursAgo(60), status: "pendiente" },
  { id: "r7", category: "electricista", title: "Instalar 3 ventiladores de techo", description: "Ya están comprados, necesito la instalación.", location: "Almagro, CABA", date: inDays(4), urgency: "media", clientName: "Hernán G.", createdAt: hoursAgo(72), status: "pendiente" },
];
