import { Reveal } from './motion/Reveal';
import { Check } from 'lucide-react';

const tiers = [
  {
    name: 'Starter',
    price: '$0',
    period: "/mo",
    description: 'For side projects and early experiments.',
    features: [
      '1 project',
      'Basic analytics',
      'Community support',
    ],
    cta: 'Start free',
    highlighted: false,
  },
  {
    name: 'Pro',
    price: '$24',
    period: "/mo",
    description: 'For small teams and growing projects.',
    features: [
      'Unlimited projects',
      'Preview deploys',
      'Real-teime analytics',
      'Priority support',
    ],
    cta: 'Get Pro',
    highlighted: true,      
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: "",
    description: 'For large teams and mission-critical applications.',
    features: [
      'Unlimited projects',
      'Dedicated account manager',
      'Custom SLAs',
      'Enterprise-grade security',
    ],
    cta: 'Contact us',
    highlighted: false,
  },
];
  
export function Pricing() {
  return (
    <section id="pricing" className="mx-auto max-w-6xl px-6 py-24">
      <Reveal className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Simple, predictable pricing.
        </h2>
        <p className="mt-4 text-white/60">
          Start free. Upgrade when you're ready. No surprises.
        </p>
      </Reveal>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
        {tiers.map((tier, i) => (
          <Reveal key={tier.name} delay={i * 0.05}>
            <div
              className={`relative flex h-full flex-col rounded-2xl border p-6 ${
                tier.highlighted
                  ? "border-accent/60 bg-accent/[0.06] shadow-2xl shadow-accent/10"
                  : "border-white/10 bg-white/[0.02]"
              }`}
            >
              {tier.highlighted && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-accent px-3 py-1 text-xs font-medium text-white">
                  Most popular
                </span>
              )}
              <h3 className="text-lg font-semibold text-white">{tier.name}</h3>
              <p className="mt-1 text-sm text-white/60">{tier.description}</p>
              <div className="mt-6 flex items-baseline gap-1">
                <span className="text-4xl font-semibold text-white">
                  {tier.price}
                </span>
                <span className="text-sm text-white/50">{tier.period}</span>
              </div>
              <ul className="mt-6 flex-1 space-y-3">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-white/70">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="#cta"
                className={`mt-8 rounded-full px-5 py-2.5 text-center text-sm font-medium transition ${
                  tier.highlighted
                    ? "bg-accent text-white hover:bg-accent/90"
                    : "border border-white/15 text-white/80 hover:border-white/30 hover:text-white"
                }`}
              >
                {tier.cta}
              </a>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

