import { Reveal } from './motion/Reveal';

const logos = ["Acme", "Northwind", "Globex", "Umbrella", "Initech", "Hooli"];

export function SocialProof() {
  return (
    <section className="border-y border-white/5 bg-white/[0.02] py-12">
        <Reveal className="mx-auto max-w-6xl px-6">
            <p className="text-center text-xs uppercase tracking-widest text-white/40">
                Trusted by engineering teams at
            </p>
             
            <div className="mt-8 grid grid-cols-2 items-center gap-8 sm:grid-cols-3 md:grid-cols-6">
                {logos.map((name) => (
                    <div 
                      key={name}
                      className="text-center text-lg font-semibold text-white/30 transition hover:text-white/60"
                    >
                      {name}
                    </div>
                ))}
            </div>
        </Reveal>
    </section>
  );
}