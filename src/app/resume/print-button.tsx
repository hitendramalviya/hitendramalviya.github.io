"use client";

import { PrinterIcon } from "@/components/icons";
import { buttonClasses } from "@/components/ui/button";

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className={buttonClasses("primary", "cursor-pointer")}
    >
      <PrinterIcon className="size-4" />
      Print / Save as PDF
    </button>
  );
}
