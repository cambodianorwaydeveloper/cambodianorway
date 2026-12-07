import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";


export function Hero() {
  const reduce = useReducedMotion();
  const fade = (delay: number) => 
    reduce
        ? {}
        : {
            initial: { opacity: 0, y: 20 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
          };

  return (
    <section className="relative overflow-hidden pt-40 pb-24">
        {/* Accent glow */}
        <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/20 blur-[120px]"
        />

        <div className="relative mx-auto max-w-4xl px-6 text-center">
            <motion.div {...fade(0)}>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs text-white/70">
                    <Sparkles className="h-3.5 w-3.5 text-accent" />
                    New in public beta
                </span>
            </motion.div>

            <motion.h1
                {...fade(0.1)}
                className="mt-6 text-5xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl"
            >
                Ship faster with a{" "}
                <span className="bg-gradient-to-r from-accent to-fuchsia-400 bg-clip-text text-transparent">
                    velocity-native
                </span>{" "}
                workflow.   
            </motion.h1>

            <motion.p
                {...fade(0.2)}
                className="mx-auto mt-6 max-w-2xl text-lg text-white/60"
            >
                Unfiy your team's tools, automate the busywork, and get from idea to production in a singel, focused workspace.
            </motion.p>

            <motion.div 
                {...fade(0.3)} 
                className="mt-10 flex items-center justify-center gap-3 sm:flex-row"
            >
                <a
                    href="#cta"
                    className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition hover:bg-white/90"
                >
                    Start free
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </a>
                <a
                    href="#features"
                    className="rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-white/80 transition hover:border-white/30 hover:text-white"
                >
                    See how it works
                </a>
            </motion.div>
        </div>
    </section>
  );
}
