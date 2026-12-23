"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { useI18n } from "@/i18n/client";
import { authClient } from "@/lib/auth-client";

export function SignOutButton() {
  const { t, href } = useI18n();
  const router = useRouter();
  const [pending, setPending] = useState(false);
  return (
    <button
      type="button"
      className="btn btn-secondary"
      disabled={pending}
      onClick={async () => {
        setPending(true);
        await authClient.signOut();
        router.replace(href("/"));
        router.refresh();
      }}
    >
      <LogOut className="size-4 rtl:-scale-x-100" aria-hidden /> {pending ? t.profile.signingOut : t.profile.signOut}
    </button>
  );
}
