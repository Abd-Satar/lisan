import "server-only";
import { cache } from "react";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";

/** Reads the Better Auth session once per request. */
export const getSession = cache(async () => auth.api.getSession({ headers: await headers() }));

/**
 * Returns the signed-in user's id and name, or redirects to sign-in. The path has no
 * locale because this also runs in Server Actions; the proxy adds the visitor's locale.
 */
export async function requireUser() {
  const session = await getSession();
  if (!session) redirect("/sign-in");
  return { id: session.user.id, name: session.user.name, email: session.user.email };
}
