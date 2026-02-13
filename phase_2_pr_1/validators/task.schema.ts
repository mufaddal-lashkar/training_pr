import { z } from "zod";

export const createTaskSchema = z.object({
    title: z.string().min(1),
    description: z.string().optional(),
    status: z.enum(["todo", "in_progress", "done"]).optional(),
    // organizationId: z.string().uuid(),
});

export const updateTaskSchema = z.object({
    title: z.string().min(1).optional(),
    description: z.string().optional(),
    status: z.enum(["todo", "in_progress", "done"]).optional(),
});

export const toggleStatusSchema = z.object({
    status: z.enum(["todo", "in_progress", "done"])
})

export const batchDeleteSchema = z.object({
    taskIds: z.array(z.string().uuid()).min(1, "At least one UUID is required")
})