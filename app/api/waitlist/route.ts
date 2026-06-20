import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";

const STORE_TYPES = ["pharmacy", "supermarket", "boutique", "other"];

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  if (!body) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const { store_name, owner_name, whatsapp, store_type, city } = body;

  if (!store_name || !owner_name || !whatsapp || !store_type || !city) {
    return NextResponse.json({ error: "All fields are required" }, { status: 400 });
  }
  if (!STORE_TYPES.includes(store_type)) {
    return NextResponse.json({ error: "Invalid store type" }, { status: 400 });
  }
  if (!/^\+?[\d\s\-]{7,15}$/.test(whatsapp)) {
    return NextResponse.json({ error: "Invalid WhatsApp number" }, { status: 400 });
  }

  const { error } = await supabaseAdmin().from("waitlist").insert({
    store_name: String(store_name).trim().slice(0, 120),
    owner_name: String(owner_name).trim().slice(0, 80),
    whatsapp: String(whatsapp).trim().slice(0, 20),
    store_type: String(store_type).trim(),
    city: String(city).trim().slice(0, 80),
  });

  if (error) {
    console.error("Supabase waitlist insert error:", error.message);
    return NextResponse.json({ error: "Could not save. Please try again." }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
