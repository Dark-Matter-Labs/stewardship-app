import "server-only";
import { createClient } from "next-sanity";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;

if (!projectId || !dataset) {
  throw new Error(
    "Missing Sanity configuration. Please check your environment variables.",
  );
}

/**
 * Holds a write token, so this module must never reach the browser.
 * NEXT_PUBLIC_SANITY_CRUD_EDITOR is only read so existing deployments keep
 * working until SANITY_API_TOKEN is set. Remove it once the token is rotated.
 */
export const client = createClient({
  projectId,
  dataset,
  apiVersion: "2024-04-01",
  token:
    process.env.SANITY_API_TOKEN || process.env.NEXT_PUBLIC_SANITY_CRUD_EDITOR,
  useCdn: false,
});
