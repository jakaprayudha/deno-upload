import { Router } from "jsr:@oak/oak@17.2.0";
import { processFile } from "../services/processor.ts";
import { jobs } from "../store/jobStore.ts";

const router = new Router();

router.post("/upload", async (ctx) => {
  const formData = await ctx.request.body.formData();
  const file = formData.get("file");

  if (!(file instanceof File)) {
    ctx.throw(400, "File is required");
  }

  const jobId = crypto.randomUUID();
  const filePath = `uploads/${jobId}-${file.name}`;

  jobs.set(jobId, "queued");

  // ⬇️ simpan file ke disk
  const bytes = new Uint8Array(await file.arrayBuffer());
  await Deno.writeFile(filePath, bytes);

  // background processing
  processFile(jobId);

  ctx.response.body = {
    jobId,
    status: "queued",
    filePath,
  };
});

router.get("/status/:id", (ctx) => {
  const id = ctx.params.id ?? "";
  ctx.response.body = {
    jobId: id,
    status: jobs.get(id) ?? "not found",
  };
});

export default router;