import Link from "next/link";
import { Check } from "lucide-react";

import { AnimatedBadge } from "@/components/chaiui/animated-badge";
import { Backdrop } from "@/components/chaiui/backdrop";
import { Footer } from "@/components/chaiui/footer";
import { SectionHead } from "@/components/chaiui/section-head";
import { StatStrip } from "@/components/chaiui/stat-strip";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Card, CardTitle } from "@/components/ui/card";
import { Highlight } from "@/components/ui/highlight";
import { PrismLogo } from "@/components/ui/prism-logo";
import { HeroActions } from "@/features/marketing/components/hero-actions";
import { ReviewAngles } from "@/features/marketing/components/review-angles";
import { SiteHeader } from "@/features/marketing/components/site-header";
import { FAQS, FEATURES, PLANS, STATS, STEPS } from "@/features/marketing/content";

const FOOTER_SECTIONS = [
  {
    title: "Product",
    links: [
      { label: "Dashboard", href: "/dashboard" },
      { label: "GitHub App", href: "/dashboard/github" },
      { label: "Pricing", href: "#pricing" },
    ],
  },
  {
    title: "Learn",
    links: [
      { label: "Review angles", href: "#angles" },
      { label: "How it works", href: "#how-it-works" },
      { label: "FAQ", href: "#faq" },
    ],
  },
];

const SECTION = "scroll-mt-24 space-y-6";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Backdrop />
      <SiteHeader />

      <main className="mx-auto w-full max-w-6xl flex-1 space-y-20 p-6 sm:space-y-28 sm:p-12">
        <section className="flex flex-col items-center gap-4 pt-8 text-center sm:pt-16">
          <AnimatedBadge className="mb-4">AI pull request reviews</AnimatedBadge>
          <h1 className="text-[42px] leading-11 font-semibold tracking-tight md:text-6xl md:leading-none lg:text-7xl">
            Reviews from every angle
          </h1>
          <p className="max-w-3xl text-base text-neutral-700 md:text-xl dark:text-neutral-400">
            PRism checks each pull request for security, performance, architecture,
            quality and maintainability, so you can <Highlight>catch bugs before they ship</Highlight>.
          </p>
          <HeroActions />
        </section>

        <StatStrip stats={STATS} />

        <section id="angles" className={SECTION}>
          <SectionHead title="How PRism reads your code">
            One pass misses nuance, so every pull request is checked from <Highlight>five angles</Highlight>.
          </SectionHead>
          <ReviewAngles />
        </section>

        <section id="features" className={SECTION}>
          <SectionHead title="Built for real repositories">
            Fast, safe and aware of the <Highlight>whole codebase</Highlight>, not only the diff.
          </SectionHead>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((feature) => (
              <Card key={feature.title} className="gap-2 p-6">
                <CardTitle>{feature.title}</CardTitle>
                <p className="text-sm leading-relaxed text-muted-foreground">{feature.text}</p>
              </Card>
            ))}
          </div>
        </section>

        <section id="how-it-works" className={SECTION}>
          <SectionHead title="How it works">
            From push to review in <Highlight>four steps</Highlight>.
          </SectionHead>
          <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step, index) => (
              <li key={step.title} className="space-y-2 border-t border-card-edge pt-5">
                <span className="font-montserrat text-sm text-muted-foreground">Step {index + 1}</span>
                <h3 className="font-montserrat font-semibold">{step.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{step.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="pricing" className={SECTION}>
          <SectionHead title="Pricing">
            Start free, then upgrade when you need <Highlight>unlimited reviews</Highlight>. Payments run on Razorpay.
          </SectionHead>
          <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
            {PLANS.map((plan) => (
              <Card key={plan.name} className="gap-5 p-6 sm:p-8">
                <div className="space-y-2">
                  <CardTitle>{plan.name}</CardTitle>
                  <p className="font-montserrat text-4xl font-semibold tracking-tight">
                    {plan.price}
                    <span className="text-sm font-normal text-muted-foreground"> / month</span>
                  </p>
                  <p className="text-sm text-muted-foreground">{plan.summary}</p>
                </div>
                <ul className="space-y-2.5 border-t border-border pt-5 text-sm">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2">
                      <Check className="mt-0.5 size-4 shrink-0 text-green-700 dark:text-green-400" aria-hidden />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button asChild className="mt-auto">
                  <Link href="/sign-in">{plan.action}</Link>
                </Button>
              </Card>
            ))}
          </div>
        </section>

        <section id="faq" className={SECTION}>
          <SectionHead title="Frequently asked questions" />
          <Accordion type="single" collapsible defaultValue={FAQS[0].question}>
            {FAQS.map((faq) => (
              <AccordionItem key={faq.question} value={faq.question}>
                <AccordionTrigger>{faq.question}</AccordionTrigger>
                <AccordionContent>{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>

        <section className="space-y-4 text-center">
          <h2 className="text-2xl font-medium sm:text-[30px]">Try PRism on your next pull request</h2>
          <p className="text-muted-foreground">
            Connecting a repository takes about <Highlight>one minute</Highlight>.
          </p>
          <Button asChild size="lg">
            <Link href="/sign-in">Install the GitHub App</Link>
          </Button>
        </section>
      </main>

      <Footer
        logo={<PrismLogo />}
        tagline="Review from every angle"
        owner="PRism"
        sections={FOOTER_SECTIONS}
      />
    </div>
  );
}
