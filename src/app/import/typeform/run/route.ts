import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { createForm } from "@/lib/forms";
import { ImportError, importTypeform, parseTypeformId } from "@/lib/import/typeform";

/** Save an imported Typeform to the visitor's account, signing them up first if needed. */
export async function GET(req: Request) {
  const url = new URL(req.url);
  const source = url.searchParams.get("url") ?? "";
  const id = parseTypeformId(source);
  if (!id) return NextResponse.redirect(new URL("/import/typeform", url));
  const user = await getCurrentUser();
  if (!user) return NextResponse.redirect(new URL(`/signup?import=${encodeURIComponent(id)}`, url));
  try {
    const { definition } = await importTypeform(id);
    const formId = await createForm(user.id, definition);
    return NextResponse.redirect(new URL(`/forms/${formId}/edit`, url));
  } catch (e) {
    const msg = e instanceof ImportError ? e.message : "import failed";
    return NextResponse.redirect(new URL(`/import/typeform?error=${encodeURIComponent(msg)}`, url));
  }
}
