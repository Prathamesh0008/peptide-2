"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

export interface AccordionItem {
  q: string;
  a: string;
}

export function Accordion({
  items,
  idPrefix = "faq",
}: {
  items: AccordionItem[];
  idPrefix?: string;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-stone-line border-y border-stone-line">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `${idPrefix}-panel-${idx}`;
        const buttonId = `${idPrefix}-btn-${idx}`;
        return (
          <div key={item.q}>
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="flex w-full items-center justify-between gap-4 py-4 text-left text-base font-semibold text-ink transition-colors hover:text-cyan-deep sm:text-base"
              >
                <span>{item.q}</span>
                {isOpen ? (
                  <Minus className="h-4 w-4 shrink-0 text-cyan-deep" aria-hidden="true" />
                ) : (
                  <Plus className="h-4 w-4 shrink-0 text-ink-muted" aria-hidden="true" />
                )}
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="pb-6 text-base leading-relaxed text-ink-muted"
            >
              {item.a}
            </div>
          </div>
        );
      })}
    </div>
  );
}
