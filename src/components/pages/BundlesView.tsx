"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { BundleBuilder } from "@/components/commerce/BundleBuilder";
import { bundles } from "@/lib/data/bundles";

function Inner() {
  const set = useSearchParams().get("set");
  const initial = bundles.some((b) => b.id === set) ? set! : "signature-trio";
  return <BundleBuilder tone="light" initial={initial} key={initial} />;
}

export function BundlesView() {
  return (
    <Suspense fallback={null}>
      <Inner />
    </Suspense>
  );
}
