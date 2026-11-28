import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";

const ALLOWED_NEXT_PATHS = ["/dashboard", "/update-password"];

/**
 * The `next` param is user-controlled (it arrives via the OAuth redirect
 * URL), so it must never be trusted blindly — an open redirect would let
 * an attacker bounce an authenticated session to an external site.
 */
function isAllowedNext(next: string): boolean {
  return (
    ALLOWED_NEXT_PATHS.includes(next) || next.startsWith("/dashboard/")
  );
}

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const requestedNext = searchParams.get("next") || "/dashboard";
  const next = isAllowedNext(requestedNext) ? requestedNext : "/dashboard";

  if (code && isSupabaseConfigured()) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) {
      return NextResponse.redirect(`${origin}${next}`);
    }
  }

  return NextResponse.redirect(`${origin}/login?error=auth_callback_failed`);
}
