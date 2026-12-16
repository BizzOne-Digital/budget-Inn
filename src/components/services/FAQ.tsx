"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { faqs } from "@/data/services";

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-mist section-space">
      <div className="container-site">
        <SectionHeading title="Frequently Asked Questions" />
        <div className="mx-auto mt-10 max-w-3xl border-t-2 border-ink">
          {faqs.map(({ question, answer }, index) => {
            const open = openIndex === index;
            return (
              <div key={question} className="border-b border-ink/20">
                <h3>
                  <button
                    type="button"
                    id={`faq-button-${index}`}
                    aria-expanded={open}
                    aria-controls={`faq-panel-${index}`}
                    onClick={() => setOpenIndex(open ? null : index)}
                    className="flex min-h-16 w-full items-center justify-between gap-4 py-4 text-left text-lg font-bold transition-colors hover:text-brand"
                  >
                    {question}
                    <ChevronDown
                      aria-hidden
                      className={`size-6 shrink-0 text-brand transition-transform duration-300 ${open ? "rotate-180" : ""}`}
                    />
                  </button>
                </h3>
                <div
                  id={`faq-panel-${index}`}
                  role="region"
                  aria-labelledby={`faq-button-${index}`}
                  inert={!open}
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out-soft ${
                    open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="pr-10 pb-6 text-lg leading-relaxed text-slate">{answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
