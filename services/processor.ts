import { jobs } from "../store/jobStore.ts";

export async function processFile(jobId: string) {
  jobs.set(jobId, "processing");

  // simulasi proses berat
  await new Promise((r) => setTimeout(r, 5000));

  jobs.set(jobId, "done");
}