"use client";

import { PrinterIcon } from "@/components/icons";

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-xl bg-ember px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-ember-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber"
    >
      <PrinterIcon className="size-4" />
      Print / Save as PDF
    </button>
  );
}
