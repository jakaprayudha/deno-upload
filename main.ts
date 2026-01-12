import { Application, send } from "jsr:@oak/oak@17.2.0";
import uploadRouter from "./routes/upload.ts";

const app = new Application();

// serve UI
app.use(async (ctx, next) => {
  if (ctx.request.url.pathname === "/") {
    await send(ctx, "index.html", {
      root: `${Deno.cwd()}/public`,
    });
    return;
  }
  await next();
});

// API
app.use(uploadRouter.routes());
app.use(uploadRouter.allowedMethods());

console.log("🚀 Server running at http://localhost:8000");
await app.listen({ port: 8000 });