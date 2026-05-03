export type Professional = {
  id: string;
  name: string;
  trade: string; // category id
  rating: number; // 0-5
  reviews: number;
  distanceKm: number;
  shortBio: string;
  premium?: boolean;
};

export const PROFESSIONALS: Professional[] = [
  { id: "p1", name: "Martín López", trade: "electricista", rating: 4.8, reviews: 124, distanceKm: 1.2, shortBio: "Instalaciones y reparaciones eléctricas. Matriculado.", premium: false },
  { id: "p2", name: "Sofía Ramírez", trade: "pintor", rating: 4.9, reviews: 210, distanceKm: 2.4, shortBio: "Pintura interior y exterior. Trabajos prolijos.", premium: true },
  { id: "p3", name: "Diego Fernández", trade: "carpintero", rating: 4.7, reviews: 88, distanceKm: 3.1, shortBio: "Muebles a medida y reparaciones." },
  { id: "p4", name: "Carolina Suárez", trade: "profesor", rating: 5.0, reviews: 56, distanceKm: 0.8, shortBio: "Profesora de matemática, primaria y secundaria." },
  { id: "p5", name: "Pablo Méndez", trade: "paseador", rating: 4.6, reviews: 132, distanceKm: 1.7, shortBio: "Paseos grupales e individuales en zona Palermo." },
  { id: "p6", name: "Valentina Ruiz", trade: "maquillador", rating: 4.9, reviews: 74, distanceKm: 4.0, shortBio: "Maquillaje social, novias y eventos." },
  { id: "p7", name: "Gonzalo Pérez", trade: "electricista", rating: 4.5, reviews: 67, distanceKm: 5.2, shortBio: "Tableros, luminarias y emergencias 24h." },
  { id: "p8", name: "Lucas Torres", trade: "pintor", rating: 4.4, reviews: 41, distanceKm: 6.8, shortBio: "Pintura económica y rápida." },
  { id: "p9", name: "Marina Gómez", trade: "carpintero", rating: 4.8, reviews: 95, distanceKm: 2.9, shortBio: "Placards, cocinas y restauración." },
  { id: "p10", name: "Federico Castro", trade: "profesor", rating: 4.7, reviews: 38, distanceKm: 3.6, shortBio: "Inglés conversacional y exámenes internacionales." },
];
