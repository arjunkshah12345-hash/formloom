import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { appUrl } from "@/lib/url";
import { createForm } from "@/lib/forms";
import { TEMPLATES } from "@/lib/templates";

/** "Use this template": copies a template into the visitor's account, signing them up first if needed. */
export async function GET(req: Request) {
  const url = new URL(req.url);
  /* Build redirects from APP_URL: on Workers req.url is the workers.dev host. */
  const base = await appUrl();
  const key = url.searchParams.get("key") ?? "";
  const template = TEMPLATES.find((t) => t.key === key);
  if (!template) return NextResponse.redirect(`${base}/templates`);
  const user = await getCurrentUser();
  if (!user) return NextResponse.redirect(`${base}/signup?template=${encodeURIComponent(key)}`);
  const id = await createForm(user.id, template.build());
  return NextResponse.redirect(`${base}/forms/${id}/edit`);
}
