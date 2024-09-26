import { z } from "zod";

export const meetingSchema = z.object({
  id: z.string(),
  empresaSolicitante: z.string().min(2, "El campo es requerido"),
  idEmpresaSolicitante: z.string().optional(),
  isNotEmpresaSolicitanteEnLista: z.boolean().optional(),
  empresaObjetivo: z.string().min(2, "El campo es requerido"),
  idEmpresaObjetivo: z.string().optional(),
  isNotEmpresaObjetivoEnLista: z.boolean().optional(),
  solicitadoPor: z.string(),
  fecha: z.date(),
  estado: z
    .enum(["Pendiente", "Aceptada", "Cancelada", "Eliminada"])
    .default("Pendiente"),
  motivo: z.string().optional(),
  notas: z.string().optional(),
  createdAt: z.string().optional(),
  turnoEmpresa: z
    .number()
    .refine((value) => value >= 0 && value <= 1)
    .default(0),
});

export type Meeting = z.infer<typeof meetingSchema>;
export type MeetingWithoutId = Omit<Meeting, "id">;
