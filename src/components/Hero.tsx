import { motion, useReducedMotion } from "framer-motion";

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section id="top" className="relative min-h-[100svh] overflow-hidden bg-green-deep text-white">
      <motion.div
        className="absolute inset-0"
        initial={reduce ? false : { scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <img
          src="/images/hero.jpg"
          alt="Pfadfinder*innen unterwegs in der Natur"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-green-deep via-green-deep/55 to-green/30" />
      </motion.div>

      <div className="relative flex min-h-[100svh] flex-col justify-end px-5 pb-16 pt-28 md:px-8 md:pb-24">
        <div className="mx-auto w-full max-w-6xl">
          <motion.p
            className="mb-3 text-sm font-bold tracking-[0.2em] text-gold uppercase"
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.5 }}
          >
            VCP Haßloch · seit 1976
          </motion.p>
          <motion.h1
            className="max-w-3xl text-5xl leading-[1.05] font-black tracking-tight md:text-7xl"
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.6 }}
          >
            Stamm Hasalaha
          </motion.h1>
          <motion.p
            className="mt-5 max-w-xl text-lg font-medium text-white/90 md:text-xl"
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.55 }}
          >
            Wir sind die Pfadfinder*innen aus Haßloch. Bei uns erleben Kinder und Jugendliche
            Abenteuer, Gemeinschaft und Natur.
          </motion.p>
          <motion.div
            className="mt-8 flex flex-wrap gap-3"
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.5 }}
          >
            <a
              href="#kontakt"
              className="rounded-full bg-gold px-6 py-3 text-base font-bold text-green-deep transition hover:bg-gold-soft"
            >
              Zur Schnupperstunde
            </a>
            <a
              href="#stamm"
              className="rounded-full border border-white/40 px-6 py-3 text-base font-bold text-white transition hover:bg-white/10"
            >
              Mehr erfahren
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
