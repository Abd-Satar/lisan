import { notFound } from "next/navigation";

// The proxy prefixes every path with a locale, so any URL that matches no page lands
// here and gets the localized not-found page inside the root layout.
export default function CatchAll() {
  notFound();
}
