"use client";

import { useSearchParams } from "next/navigation";
import type { ComponentProps } from "react";
import Homepage from "./homepage";

type Props = Omit<ComponentProps<typeof Homepage>, "initialQuery">;

// Reads ?q= (set by the navbar search on sub-pages) in the browser instead of
// on the server. That lets the home page be prerendered once and served as a
// static file, rather than rendered on every request (which is what used up
// the Vercel Hobby CPU allowance).
// The page wraps this in <Suspense> with a plain <Homepage> fallback, so the
// prerendered HTML still contains the full question feed for crawlers.
export default function HomepageFromUrl(props: Props) {
  const q = useSearchParams().get("q") ?? "";

  return <Homepage {...props} initialQuery={q} />;
}
