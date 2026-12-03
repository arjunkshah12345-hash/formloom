import { NextResponse } from "next/server";
import { ImportError, importTypeform } from "@/lib/import/typeform";

/** Preview an import: Typeform link in, Formloom definition out. Nothing is saved. */
export async function POST(req: Request) {
  const body = (await req.json().catch(() => ({}))) as { url?: unknown };
  const url = typeof body.url === "string" ? body.url.slice(0, 300) : "";
  try {
    const result = await importTypeform(url);
    return NextResponse.json(result);
  } catch (e) {
    const message = e instanceof ImportError ? e.message : "Something went wrong importing that form.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
