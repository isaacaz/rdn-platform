import { resourceSchema } from "@/modules/resources/data/schema";
import { z } from "zod";

export const registerBusinessSchema = z.object({
  id: z.string().optional(),
  nombreEmpresa: z
    .string()
    .min(1, "El nombre de la empresa no puede estar vacío.")
    .max(255, "El nombre de la empresa no puede exceder los 255 caracteres."),
  nombreRepresentante: z
    .string()
    .min(1, "El nombre del representante no puede estar vacío.")
    .max(
      255,
      "El nombre del representante no puede exceder los 255 caracteres."
    ),
  lugarResidenciaEmpresa: z
    .string()
    .min(1, "El lugar de residencia de la empresa no puede estar vacío.")
    .max(
      255,
      "El lugar de residencia de la empresa no puede exceder los 255 caracteres."
    ),
  pais: z
    .string()
    .min(1, "El país no puede estar vacío.")
    .max(255, "El país no puede exceder los 255 caracteres."),
  direccion: z
    .string()
    .min(1, "La dirección no puede estar vacía.")
    .max(255, "La dirección no puede exceder los 255 caracteres."),
  nit: z
    .string()
    .min(1, "El NIT no puede estar vacío.")
    .max(255, "El NIT no puede exceder los 255 caracteres."),
  telefonoEmpresa: z
    .string()
    .min(1, "El teléfono de la empresa no puede estar vacío.")
    .max(255, "El teléfono de la empresa no puede exceder los 255 caracteres."),
  emailEmpresa: z
    .string()
    .min(1, "El correo electrónico de la empresa no puede estar vacío.")
    .max(
      255,
      "El correo electrónico de la empresa no puede exceder los 255 caracteres."
    )
    .email("El correo electrónico no tiene un formato válido."),
  paginaWeb: z
    .string()
    .min(1, "La página web no puede estar vacía.")
    .max(500, "La página web no puede exceder los 500 caracteres.")
    .refine((value) => /^https:\/\/[^\s/$.?#].[^\s]*$/.test(value), {
      message: "La página web debe tener el formato https://tu-dominio.",
    }),
  actividadRubro: z
    .string()
    .min(1, "La actividad o rubro no puede estar vacío.")
    .max(255, "La actividad o rubro no puede exceder los 255 caracteres."),
  nombreParticipante: z
    .string()
    .min(1, "El nombre del participante no puede estar vacío.")
    .max(
      255,
      "El nombre del participante no puede exceder los 255 caracteres."
    ),
  ci: z
    .string()
    .min(1, "El CI no puede estar vacío.")
    .max(255, "El CI no puede exceder los 255 caracteres."),
  cargoParticipante: z
    .string()
    .min(1, "El cargo del participante no puede estar vacío.")
    .max(255, "El cargo del participante no puede exceder los 255 caracteres."),
  modalidadParticipacion: z
    .string()
    .min(1, "La modalidad de participación no puede estar vacía.")
    .max(
      255,
      "La modalidad de participación no puede exceder los 255 caracteres."
    ),
  telefonoParticipante: z
    .string()
    .min(1, "El teléfono del participante no puede estar vacío.")
    .max(
      255,
      "El teléfono del participante no puede exceder los 255 caracteres."
    ),
  ofertaProductos: z
    .string()
    .min(1, "La oferta de productos no puede estar vacía.")
    .max(255, "La oferta de productos no puede exceder los 255 caracteres."),
  demandaProductos: z
    .string()
    .min(1, "La demanda de productos no puede estar vacía.")
    .max(255, "La demanda de productos no puede exceder los 255 caracteres."),
  idResource: z
    .string()
    .min(1, "El comprobante de pago es necesario.")
    .default(""),
  resource: resourceSchema.optional().nullable(),
  idUser: z.string(),
  estado: z.enum(["Pendiente", "Aprobado", "Rechazado"]),
  date: z.date().default(() => new Date()),
  motivo: z.string().optional(),
  plan: z.string(),
  monto: z.number(),
  tipoUsuario: z.enum(["EMPRESA", "ADMINISTRADOR"]),
  facturacion: z
    .object({
      razonSocial: z.string().min(1, "La razón social no puede estar vacía."),
      nroDocumento: z
        .string()
        .min(1, "El número de documento no puede estar vacío."),
      //  complemento: z.string().min(1, "El complemento no puede estar vacío."),
      tipoDocumento: z.enum(["NIT", "CI"]),
      correo: z
        .string()
        .email("El correo electrónico no tiene un formato válido."),
    })
    .optional(),
});

export type RegisterBusiness = z.infer<typeof registerBusinessSchema>;
export type RegisterBusinessWithoutId = Omit<RegisterBusiness, "id">;
