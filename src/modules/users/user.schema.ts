import { z } from "zod";
import { Role, Status } from "../../types";

export const updateRoleSchema = z.object({
  role: z.nativeEnum(Role, {
    error: `Role must be one of: ${Object.values(Role).join(", ")}`,
  }),
});

export const updateStatusSchema = z.object({
  status: z.nativeEnum(Status, {
    error: `Status must be one of: ${Object.values(Status).join(", ")}`,
  }),
});

export type UpdateRoleInput = z.infer<typeof updateRoleSchema>;
export type UpdateStatusInput = z.infer<typeof updateStatusSchema>;
