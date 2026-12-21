import { JsonLd } from "@/components/json-ld";
import { faqJsonLd } from "@/lib/seo";
import { faqs as defaultFaqs } from "@/lib/site";

type FaqItem = { question: string; answer: string };

export function FaqSection({
  items = defaultFaqs,
  title = "Hydro jetting FAQs",
}: {
  items?: readonly FaqItem[];
  title?: string;
}) {
  return (
    <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <JsonLd data={faqJsonLd(items)} />
      <h2 className="font-heading text-3xl font-semibold tracking-tight">
        {title}
      </h2>
      <p className="mt-3 text-sm text-[oklch(0.45_0.03_235)]">
        Straight answers for homeowners and facility managers searching for
        hydro jetting on the North Shore.
      </p>
      <dl className="mt-10 space-y-8">
        {items.map((item) => (
          <div
            key={item.question}
            className="border-t border-[oklch(0.88_0.02_230)] pt-6"
          >
            <dt className="font-heading text-lg font-semibold text-[oklch(0.25_0.04_235)]">
              {item.question}
            </dt>
            <dd className="mt-3 text-base leading-relaxed text-[oklch(0.38_0.03_235)]">
              {item.answer}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
