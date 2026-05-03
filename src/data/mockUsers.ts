export type UserRole = "cliente" | "profesional";

export type MockUser = {
  email: string;
  password: string;
  name: string;
  phone: string;
  role: UserRole;
  trade?: string;        // categoría/oficio (solo profesional)
  serviceRadiusKm?: number;
  premium?: boolean;
};

export const MOCK_USERS: MockUser[] = [
  {
    email: "cliente@publicate.app",
    password: "123456",
    name: "Lucía Fernández",
    phone: "+54 11 5555-1111",
    role: "cliente",
  },
  {
    email: "pro@publicate.app",
    password: "123456",
    name: "Martín López",
    phone: "+54 11 5555-2222",
    role: "profesional",
    trade: "electricista",
    serviceRadiusKm: 10,
    premium: false,
  },
  {
    email: "premium@publicate.app",
    password: "123456",
    name: "Sofía Ramírez",
    phone: "+54 11 5555-3333",
    role: "profesional",
    trade: "pintor",
    serviceRadiusKm: 15,
    premium: true,
  },
];
