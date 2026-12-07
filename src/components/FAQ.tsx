import { useState } from "react";
import { Reveal } from "./motion/Reveal";
import { ChevronDown } from "lucide-react";

const items = [
  {
    q: "Is there a free tier?",
    a: "Yes — the Starter plan is free forever for up to one project, with no credit card required.",
  },
  {
    q: "Can I self-host?",
    a: "Enterprise customers can deploy on dedicated infrastructure. Reach out to sales for details.",
  },
  {
    q: "How does billing work?",
    a: "Plans are billed monthly or annually. Annual plans include two months free. Cancel anytime.",
  },
  {
    q: "Do you offer a migration service?",
    a: "Yes — Pro and Enterprise plans include guided migration from Vercel, Netlify, and Heroku.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="mx-auto max-w-3xl px-6 py-24">
      <Reveal>
        <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Frequently asked questions
        </h2>
      </Reveal>

      <Reveal delay={0.1} className="mt-10 divide-y divide-white/10 border-y border-white/10">
        {items.map((item, i) => {
          const isOpen = open === i;
          return (
            <div key={item.q}>
              <button
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 py-5 text-left"
              >
                <span className="text-base font-medium text-white">{item.q}</span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-white/50 transition-transform ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              <div
                className="grid transition-all duration-300"
                style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
              >
                <div className="overflow-hidden">
                  <p className="pb-5 text-sm text-white/60">{item.a}</p>
                </div>
              </div>
            </div>
          );
        })}
      </Reveal>
    </section>
  );
}
