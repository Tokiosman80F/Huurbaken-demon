import type { ReactNode } from "react";
import { Container } from "@/components/ui/container";

// Top of every inner page: big title + lead on the fine-line background.
export function PageHero({ title, lead, children }: { title: string; lead?: string; children?: ReactNode }) {
  return (
    <section className="hero-night relative isolate overflow-hidden pt-14 pb-14 md:pt-24 md:pb-20">
      <div aria-hidden className="hero-lines pointer-events-none absolute inset-x-0 -top-30 -z-10 h-[700px]" />
      <Container>
        <div className="max-w-[820px]">
          <h1 className="text-[38px] font-semibold leading-[1.05] tracking-[-0.02em] text-balance md:text-[64px]">{title}</h1>
          {lead && <p className="mt-6 max-w-[680px] text-[18px] leading-[1.55] md:text-[20px]">{lead}</p>}
        </div>
        {children}
      </Container>
    </section>
  );
}

export function SectionHeading({ eyebrow, title, intro }: { eyebrow?: string; title: string; intro?: string }) {
  return (
    <div className="max-w-[720px]">
      {eyebrow && <p className="mb-4 text-sm font-semibold tracking-[0.02em] text-primary">{eyebrow}</p>}
      <h2 className="text-[30px] font-semibold leading-[1.1] tracking-[-0.02em] md:text-[44px]">{title}</h2>
      {intro && <p className="mt-5 max-w-[640px] text-[18px] leading-[1.55] md:text-[20px]">{intro}</p>}
    </div>
  );
}
