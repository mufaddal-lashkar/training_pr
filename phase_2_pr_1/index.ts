import { Elysia } from "elysia";
import { taskRoutes } from "./routes/taskRoutes.ts";

const app = new Elysia()
    .use(taskRoutes)
    .get("/", () => "Hello from Bun + Elysia")
    .listen(3000);

console.log(
    `Server running at http://localhost:${app.server?.port}`
);