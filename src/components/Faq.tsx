"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import Link from "next/link";

type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

interface FAQsProps {
  faqItems: FaqItem[];
}

export default function FAQs({ faqItems }: FAQsProps) {
  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-5xl px-4 md:px-6">
        {/* Header */}
        <div className="max-w-3xl mb-10">
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl lg:text-5xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-3 text-muted-foreground text-base md:text-lg leading-relaxed">
            Explore answers to the most common questions about our platform,
            services, and features — all in one place.
          </p>
        </div>

        {/* Accordion */}
        <div className="divide-y divide-border/50 border-t border-border/50">
          <Accordion type="single" collapsible className="w-full">
            {faqItems.map((item, index) => (
              <AccordionItem
                key={item.id}
                value={item.id}
                className="py-3 md:py-4"
              >
                <AccordionTrigger className="flex w-full items-center text-left font-medium text-base md:text-lg hover:no-underline group">
                  <span className="text-muted-foreground font-mono text-sm mr-3 min-w-[2rem] opacity-70">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="flex-1 leading-relaxed group-data-[state=open]:text-primary transition-colors">
                    {item.question}
                  </span>
                </AccordionTrigger>

                <AccordionContent className="flex items-start gap-2  pt-1 text-muted-foreground text-sm md:text-base leading-relaxed">
                  <span className="font-mono text-xs md:text-sm text-muted-foreground opacity-70 mt-0.5 select-none">
                    Ans:
                  </span>
                  <span className="flex-1 pl-[1rem]">{item.answer}</span>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        {/* Support CTA */}
        <p className="mt-10 text-muted-foreground text-sm md:text-base">
          Can&apos;t find what you&apos;re looking for?{" "}
          <Link
            href="/connect/help"
            className="font-medium text-primary hover:underline underline-offset-4"
          >
            Contact our support team
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
