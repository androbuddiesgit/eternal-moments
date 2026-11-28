/**
 * CLI — sinkronisasi template ke Supabase secara manual.
 *
 *   npm run sync:templates
 *
 * Loads .env.local (same file the Next.js app uses) and upserts every entry
 * of TEMPLATE_REGISTRY into `public.invitation_templates` via the same
 * syncTemplates() the dashboard auto-sync uses. Idempotent — safe to run
 * any time. Requires SUPABASE_SERVICE_ROLE_KEY in .env.local.
 *
 * Needs `tsx` (devDependency): run `npm install` once after pulling.
 */
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { syncTemplates } from "../src/lib/templates-sync";

/** Minimal .env.local loader (this repo has no dotenv dependency). */
function loadEnvLocal(): void {
  const envPath = join(process.cwd(), ".env.local");
  if (!existsSync(envPath)) return;
  for (const line of readFileSync(envPath, "utf8").split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eqIndex = trimmed.indexOf("=");
    if (eqIndex === -1) continue;
    const key = trimmed.slice(0, eqIndex).trim();
    let value = trimmed.slice(eqIndex + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (process.env[key] === undefined) {
      process.env[key] = value;
    }
  }
}

async function main(): Promise<void> {
  loadEnvLocal();
  try {
    const result = await syncTemplates();
    console.log(
      `✓ Synced ${result.synced} templates: ${result.slugs.join(", ")}`
    );
  } catch (error) {
    console.error(
      "✗ Template sync failed:",
      error instanceof Error ? error.message : error
    );
    process.exit(1);
  }
}

void main();
