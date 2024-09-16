import { z } from "zod";

export const userSchema = z.object({
  id: z.string().optional(),
  name: z.string(),
  email: z.string(),
  position: z.string().optional(),
  rol: z.string(),
  provider: z.enum(["google.com", "microsoft.com"]).optional(),
  idDepartment: z.string(),
  hasAccount: z.boolean().optional(),
  createAccount: z.boolean().optional(),
  sendEmail: z.boolean().optional(),
  can: z.array(z.string()).optional(),
});

export type User = z.infer<typeof userSchema>;
export type UserWithoutId = Omit<User, "id">;
