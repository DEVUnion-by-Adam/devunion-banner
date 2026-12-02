import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Vary": "Origin"
};

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json", "Cache-Control": "no-store" }
  });
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);

  try {
    const origin = req.headers.get("origin");
    if (!origin) return json({ error: "Origin required" }, 403);

    let hostname: string;
    try {
      const parsed = new URL(origin);
      if (parsed.protocol !== "https:" && parsed.hostname !== "localhost") {
        return json({ error: "HTTPS origin required" }, 403);
      }
      hostname = parsed.hostname.toLowerCase();
    } catch {
      return json({ error: "Invalid origin" }, 400);
    }

    const body = await req.json();
    if (!body || typeof body.site_id !== "string" ||
        !/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(body.site_id) ||
        body.event !== "impression") {
      return json({ error: "Invalid event" }, 400);
    }

    const configuredSecretMap = Deno.env.get("SUPABASE_SECRET_KEYS");
    let legacySecret: string | undefined;
    if (configuredSecretMap) {
      try {
        const parsed = JSON.parse(configuredSecretMap);
        if (parsed && typeof parsed.default === "string") legacySecret = parsed.default;
      } catch {
        return json({ error: "Server configuration error" }, 500);
      }
    }
    const secretKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? legacySecret;
    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    if (!supabaseUrl || !secretKey) return json({ error: "Server configuration error" }, 500);

    const admin = createClient(supabaseUrl, secretKey, {
      auth: { persistSession: false, autoRefreshToken: false }
    });

    const { data: site, error: siteError } = await admin
      .from("banner_sites")
      .select("id, domain, enabled")
      .eq("id", body.site_id)
      .eq("enabled", true)
      .maybeSingle();

    if (siteError) throw siteError;
    if (!site || site.domain.toLowerCase() !== hostname) {
      return json({ error: "Domain not approved" }, 403);
    }

    const since = new Date(Date.now() - 60_000).toISOString();
    const { count, error: countError } = await admin
      .from("banner_events")
      .select("id", { count: "exact", head: true })
      .eq("site_id", site.id)
      .gte("created_at", since);

    if (countError) throw countError;
    if ((count ?? 0) >= 600) return json({ error: "Rate limit exceeded" }, 429);

    const { error: insertError } = await admin
      .from("banner_events")
      .insert({ site_id: site.id, event_type: "impression" });

    if (insertError) throw insertError;
    return json({ success: true });
  } catch (error) {
    console.error("banner-event failed", error);
    return json({ error: "Request could not be processed" }, 500);
  }
});
