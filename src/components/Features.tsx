import { Reveal } from './motion/Reveal';
import { Zap, Shield, BarChart3, GitBranch, Layers } from 'lucide-react';

export function Features() {
  return (
    <section id="features" className="mx-auto max-w-6xl px-6 py-24">
        <Reveal className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-accent">
                Features
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Everything you need to ship faster
            </h2>
            <p className="mt-4 text-white/60">
                A focused toolkit designed for teams who care about speed and craft.
            </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-6">
            {/* Hero tile */}
            <Reveal className="md:col-span-4">
                <BentoCard className="h-full">
                    <Zap className="h-6 w-6 text-accent" />
                    <h3 className="mt-4 text-lg font-semibold text-white">
                        All-in-one workspace
                    </h3>
                    <p className="mt-2 text-sm text-white/60">
                        Push to main and go live in seconds -with atomic rollbacks and
                        zero-downtime migrations baked in.
                    </p>
                    <div className="mt-6 rounded-xl border border-white/10 bg-black/40 p-4 font-mono text-xs text-white/50">
                        <span className="text-accent">$</span> vel deploy --prod
                        <br />
                        <span className="text-green-400">✔</span> Build complete in 4.2s
                        <br />
                        <span className="text-green-400">✔</span> live at velocity.app
                    </div>
                </BentoCard>
            </Reveal>
                    
            <Reveal className="md:col-span-2" delay={0.05}>
                <BentoCard className="h-full">
                    <Shield className="h-6 w-6 text-accent" />
                    <h3 className="mt-4 text-lg font-semibold text-white">
                        Secure by default
                    </h3>
                    <p className="mt-2 text-sm text-white/60">
                        SOC 2, end-to-end encryption, and fine-grained access controls out of the box.
                    </p>
                </BentoCard>
            </Reveal>

            <Reveal className="md:col-span-2" delay={0.1}>
                <BentoCard className="h-full">
                    <BarChart3 className="h-6 w-6 text-accent" />
                    <h3 className="mt-4 text-lg font-semibold text-white">
                        Real-time metrics
                    </h3>
                    <p className="mt-2 text-sm text-white/60">
                        Live dashboards and alerts to keep your team informed and proactive.
                    </p>
                </BentoCard>
            </Reveal>

            <Reveal className="md:col-span-2" delay={0.15}>
                <BentoCard className="h-full">
                    <GitBranch className="h-6 w-6 text-accent" />
                    <h3 className="mt-4 text-lg font-semibold text-white">
                        Git integration
                    </h3>
                    <p className="mt-2 text-sm text-white/60">
                        Seamlessly integrate with your existing Git workflow for version control and collaboration.
                    </p>
                </BentoCard>
            </Reveal>

            <Reveal className="md:col-span-2" delay={0.2}>
                <BentoCard className="h-full">
                    <Layers className="h-6 w-6 text-accent" />
                    <h3 className="mt-4 text-lg font-semibold text-white">
                        Modular architecture
                    </h3>
                    <p className="mt-2 text-sm text-white/60">
                        Build and scale your applications with a modular architecture that promotes reusability and maintainability.
                    </p>
                </BentoCard>
            </Reveal>
        </div>
    </section>
  );
}

function BentoCard({ 
    children, 
    className = "",
}: { 
    children: React.ReactNode; 
    className?: string 
}) {
  return (
    <div
      className={`rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-colors hover:border-white/20 hover:bg-white/[0.04] ${className}`}
    >
      {children}
    </div>
  );
}