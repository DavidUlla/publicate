import { createContext, useContext, useMemo, useState, ReactNode, useCallback } from "react";
import { SEED_REQUESTS, type JobRequest, type RequestStatus } from "@/data/mockRequests";

type NewRequestInput = Omit<JobRequest, "id" | "createdAt" | "status" | "clientName"> & {
  clientName: string;
};

type RequestsContextValue = {
  requests: JobRequest[];
  getById: (id: string) => JobRequest | undefined;
  getByCategory: (categoryId: string) => JobRequest[];
  createRequest: (input: NewRequestInput) => JobRequest;
  updateStatus: (id: string, status: RequestStatus) => void;
};

const RequestsContext = createContext<RequestsContextValue | undefined>(undefined);

export function RequestsProvider({ children }: { children: ReactNode }) {
  const [requests, setRequests] = useState<JobRequest[]>(SEED_REQUESTS);

  const getById = useCallback(
    (id: string) => requests.find((r) => r.id === id),
    [requests]
  );

  const getByCategory = useCallback(
    (categoryId: string) => requests.filter((r) => r.category === categoryId),
    [requests]
  );

  const createRequest = useCallback((input: NewRequestInput) => {
    const newReq: JobRequest = {
      ...input,
      id: `r${Date.now()}`,
      createdAt: new Date().toISOString(),
      status: "pendiente",
    };
    setRequests((prev) => [newReq, ...prev]);
    return newReq;
  }, []);

  const updateStatus = useCallback((id: string, status: RequestStatus) => {
    setRequests((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
  }, []);

  const value = useMemo(
    () => ({ requests, getById, getByCategory, createRequest, updateStatus }),
    [requests, getById, getByCategory, createRequest, updateStatus]
  );

  return <RequestsContext.Provider value={value}>{children}</RequestsContext.Provider>;
}

export function useRequests() {
  const ctx = useContext(RequestsContext);
  if (!ctx) throw new Error("useRequests debe usarse dentro de RequestsProvider");
  return ctx;
}
