import Elysia, { status } from "elysia";
import { db } from "../db/db.ts";
import { tasks } from "../db/schema.ts";
import { and, eq, inArray } from "drizzle-orm";
import { createTaskSchema, updateTaskSchema, batchDeleteSchema, toggleStatusSchema } from "../validators/task.schema.ts";
import { success } from "zod";

const organizationId = "3f9c2e6a-8b7d-4f1a-9c52-6a1e0d7b4c83"

export const taskRoutes = new Elysia({ prefix: "/tasks" }) // fetched from middleware

    // GET /tasks
    .get("/", async () => {
        try {
            // const { organizationId } = getTasksQuerySchema.parse(ctx.query);

            // TODO: implement organization scoping
            const result = await db
                .select()
                .from(tasks)
                .where(eq(tasks.organizationId, organizationId))

            if (!result) {
                throw new Response("Tasks not found", { status: 404 })
            }

            return {
                success: true,
                status: 200,
                result,
                message: "Tasks fetched successfully"
            };

        } catch (error) {
            throw new Response(`Internal server error :: ${error}`, { status: 500 })
        }
    })

    // GET /tasks/:id
    .get("/:id", async ({ params }) => {
        try {
            const task = await db
                .select()
                .from(tasks)
                .where(and(
                    eq(tasks.id, params.id),
                    eq(tasks.organizationId, organizationId)
                ))
                .then((res) => res[0]);

            // TODO: handle "task not found"
            if (!task) {
                throw new Response("Task not found", { status: 404 })
            }

            return {
                success: true,
                status: 200,
                task,
                message: "Task fetched successfully"
            };
        } catch (error) {
            throw new Response(`Internal server error :: ${error}`, { status: 500 })
        }
    })

    // POST /tasks
    .post("/", async ({ body }) => {
        try {
            const data = createTaskSchema.parse(body);

            const { title, description, status } = data

            const [task] = await db.insert(tasks)
                .values({
                    id: crypto.randomUUID(),
                    title: title,
                    description: description,
                    status: status,
                    organizationId: organizationId,
                    createdAt: new Date(),
                    updatedAt: new Date()
                })
                .returning()

            return {
                success: true,
                status: 200,
                task,
                message: "Task created successfully"
            }
        } catch (error) {
            throw new Response(`Internal server error :: ${error}`, { status: 500 })
        }
    })

    // PUT /tasks/:id
    .put("/:id", async ({ params, body }) => {
        try {
            const data = updateTaskSchema.parse(body);

            const [updated] = await db
                .update(tasks)
                .set({
                    ...data,
                    updatedAt: new Date(),
                })
                .where(and(
                    eq(tasks.id, params.id),
                    eq(tasks.organizationId, organizationId)
                ))
                .returning();

            // TODO: handle "task not found"
            if (!updated) {
                throw new Response("Task not found", { status: 404 })
            }

            return {
                success: true,
                status: 200,
                updated,
                message: "Task updated successfully"
            };
        } catch (error) {
            throw new Response(`Internal server error :: ${error}`, { status: 500 })
        }
    })

    // DELETE /tasks/:id
    .delete("/:id", async ({ params }) => {
        try {
            const [deleted] = await db
                .delete(tasks)
                .where(and(
                    eq(tasks.id, params.id),
                    eq(tasks.organizationId, organizationId)
                ))
                .returning();

            // TODO: handle "task not found"
            if (!deleted) {
                throw new Response("Task not found", { status: 404 })
            }

            return {
                success: true,
                status: 200,
                deleted,
                message: "Task deleted successfully"
            }
        } catch (error) {
            throw new Response(`Internal server error :: ${error}`, { status: 500 })
        }
    })

    // DELETE /tasks
    .delete("/batch-delete", async ({ body }) => {
        try {
            const data = batchDeleteSchema.parse(body)
            const { taskIds } = data

            const deleted = await db
                .delete(tasks)
                .where(and(
                    inArray(tasks.id, taskIds),
                    eq(tasks.organizationId, organizationId)
                ))
                .returning()

            return {
                success: true,
                status: 200,
                deletedTasksCount: deleted.length,
                message: "Tasks batch deleted successfully"
            }

        } catch (error) {
            throw new Response(`Internal server error :: ${error}`, { status: 500 })
        }
    })

    // PATCH /tasks
    .patch("/:id", async ({params, body}) => {
        try {
            const data = toggleStatusSchema.parse(body)
            const { status } = data

            const [updated] = await db
            .update(tasks)
            .set({
                status: status,
                updatedAt: new Date()
            })
            .where(and(
                eq(tasks.id, params.id),
                eq(tasks.organizationId, organizationId)
            ))
            .returning()

            if(!updated) {
                throw new Response("Task not found", {status: 404})
            }

            return {
                success: true,
                status: 200,
                updated,
                message: "Status toggled successfully"
            }
        } catch (error) {
            throw new Response(`Internal server error :: ${error}`, { status: 500 })
        }
    })


