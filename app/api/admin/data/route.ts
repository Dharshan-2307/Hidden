import { NextRequest, NextResponse } from "next/server";
import { isAdminRequestAuthenticated } from "@/lib/admin-auth";
import { getSupabaseAdmin, SUPABASE_STORE_TABLE } from "@/lib/supabase-admin";

const ALLOWED_KEYS = new Set([
  "iste_announcements",
  "iste_events",
  "iste_achievements",
  "iste_teams",
  "iste_event_gallery",
  "iste_hidden_gallery_ids",
  "iste_gallery_hero_overrides",
  "iste_celebration_gallery",
  "iste_support_tickets",
  "iste_resources",
]);

export async function GET() {
  try {
    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase
      .from(SUPABASE_STORE_TABLE)
      .select("key, value");

    if (error) {
      return NextResponse.json({ data: null, offline: true, error: error.message });
    }

    const map: Record<string, unknown> = {};
    for (const row of data || []) {
      map[row.key] = row.value;
    }

    return NextResponse.json({ data: map });
  } catch (err: any) {
    return NextResponse.json({
      data: null,
      offline: true,
      error: err?.message || "Failed to load store",
    });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const authed = await isAdminRequestAuthenticated();
    if (!authed) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const key = String(body?.key || "");
    const value = body?.value;

    if (!ALLOWED_KEYS.has(key)) {
      return NextResponse.json({ error: "Invalid store key" }, { status: 400 });
    }

    const supabase = getSupabaseAdmin();
    const { error } = await supabase.from(SUPABASE_STORE_TABLE).upsert(
      {
        key,
        value: value ?? [],
        updated_at: new Date().toISOString(),
      },
      { onConflict: "key" }
    );

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ ok: true });
  } catch (err: any) {
    return NextResponse.json(
      { error: err?.message || "Failed to save" },
      { status: 500 }
    );
  }
}

// Public endpoint for submitting support tickets without admin login
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const ticket = body?.ticket;
    if (!ticket || typeof ticket !== "object") {
      return NextResponse.json({ error: "Invalid ticket" }, { status: 400 });
    }

    const supabase = getSupabaseAdmin();
    const { data: existing } = await supabase
      .from(SUPABASE_STORE_TABLE)
      .select("value")
      .eq("key", "iste_support_tickets")
      .maybeSingle();

    const currentList = Array.isArray(existing?.value) ? existing.value : [];
    const updated = [{ ...ticket, id: Date.now() }, ...currentList];

    const { error } = await supabase.from(SUPABASE_STORE_TABLE).upsert(
      {
        key: "iste_support_tickets",
        value: updated,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "key" }
    );

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ ok: true });
  } catch (err: any) {
    return NextResponse.json(
      { error: err?.message || "Failed to submit ticket" },
      { status: 500 }
    );
  }
}
