import { z } from "zod";

export const createRecordSchema = z.object({
  amount: z.number({
    error: "Amount is required and must be a number",
  }).positive("Amount must be positive"),
  type: z.enum(["INCOME", "EXPENSE"], {
    error: "Type must be either INCOME or EXPENSE",
  }),
  category: z.string({
    error: "Category is required",
  }).min(1, "Category cannot be empty"),
  date: z.string({
    error: "Date is required",
  }).datetime({ message: "Date must be a valid ISO8601 string" }),
  notes: z.string().optional(),
  userId: z.string().uuid("Invalid user ID format").optional(), // Allow assigning to specific user
});

export const updateRecordSchema = z.object({
  amount: z.number().positive("Amount must be positive").optional(),
  type: z.enum(["INCOME", "EXPENSE"], {
    error: "Type must be either INCOME or EXPENSE",
  }).optional(),
  category: z.string().min(1, "Category cannot be empty").optional(),
  date: z.string().datetime({ message: "Date must be a valid ISO8601 string" }).optional(),
  notes: z.string().optional(),
});

export const filterRecordsSchema = z.object({
  startDate: z.string().datetime().optional(),
  endDate: z.string().datetime().optional(),
  type: z.enum(["INCOME", "EXPENSE"]).optional(),
  category: z.string().optional(),
});

export type CreateRecordInput = z.infer<typeof createRecordSchema>;
export type UpdateRecordInput = z.infer<typeof updateRecordSchema>;
export type FilterRecordsInput = z.infer<typeof filterRecordsSchema>;
