import { z } from "zod";

export const meetingSchema = z.object({
  id: z.string(),
  empresaSolicitante: z.string(),
  empresaObjetivo: z.string(),
  solicitadoPor: z.string(),
  fecha: z.date(),
  estado: z
    .enum(["Pendiente", "Aceptada", "Rechazada", "Cancelada"])
    .default("Pendiente"),
  motivo: z.string().optional(),
  notas: z.string().optional(),
  createdAt: z.string().optional(),
});

export type Meeting = z.infer<typeof meetingSchema>;
export type MeetingWithoutId = Omit<Meeting, "id">;
