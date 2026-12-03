import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { appUrl } from "@/lib/url";
import { createForm } from "@/lib/forms";
import { ImportError, importTypeform, parseTypeformId } from "@/lib/import/typeform";

/** Save an imported Typeform to the visitor's account, signing them up first if needed. */
export async function GET(req: Request) {
  const url = new URL(req.url);
  /* Build redirects from APP_URL: on Workers req.url is the workers.dev host. */
  const base = await appUrl();
  const source = url.searchParams.get("url") ?? "";
  const id = parseTypeformId(source);
  if (!id) return NextResponse.redirect(`${base}/import/typeform`);
  const user = await getCurrentUser();
  if (!user) return NextResponse.redirect(`${base}/signup?import=${encodeURIComponent(id)}`);
  try {
    const { definition } = await importTypeform(id);
    const formId = await createForm(user.id, definition);
    return NextResponse.redirect(`${base}/forms/${formId}/edit`);
  } catch (e) {
    const msg = e instanceof ImportError ? e.message : "import failed";
    return NextResponse.redirect(`${base}/import/typeform?error=${encodeURIComponent(msg)}`);
  }
}
