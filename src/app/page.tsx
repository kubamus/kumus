"use client";

import { motion } from "motion/react";

const developer = {
  firstName: "Kuba",
  lastName: "Musielski",
  name: "Kuba Musielski",
  role: "Fullstack Web Developer",
  email: "musielskikuba@gmail.com",
  location: "Poland",
  cv: "/kuba-musielski-cv.txt",
};

const stats = [
  ["07+", "years shipping"],
  ["42", "production releases"],
  ["LIVE", "available for builds"],
];

const stack = [
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "PostgreSQL",
  "Prisma",
  "Tailwind",
  "Docker",
  "AWS",
  "Playwright",
  "Biome",
  "CI/CD",
];

const marqueeStack = [...stack, ...stack].map((item, index) => ({
  id: `${index < stack.length ? "primary" : "repeat"}-${item}`,
  item,
}));

const projectTiles = Array.from(
  { length: 12 },
  (_, tile) => `tile-${tile + 1}`,
);

const projects = [
  {
    code: "01",
    name: "Ops Command Center",
    type: "SaaS Dashboard",
    impact: "Reduced manual reporting time by 68% with real-time workflows.",
    tech: "Next.js / PostgreSQL / WebSockets",
    glow: "rgba(53,255,114,0.3)",
  },
  {
    code: "02",
    name: "Commerce Engine",
    type: "Headless Storefront",
    impact: "Built checkout, catalog search, and admin tools for launch week.",
    tech: "React / Node.js / Stripe",
    glow: "rgba(69,217,255,0.26)",
  },
  {
    code: "03",
    name: "Creator Analytics",
    type: "Data Product",
    impact: "Unified campaign, audience, and revenue signals into one console.",
    tech: "TypeScript / Prisma / Charts",
    glow: "rgba(255,63,85,0.24)",
  },
];

const socials = [
  ["GitHub", "https://github.com/kuamus", "#f7f7f7"],
  ["Email", "mailto:musielskikuba@gmail.com", "#ff3f55"],
];

const easeOut = [0.22, 1, 0.36, 1] as const;

const revealUp = {
  hidden: { opacity: 0, y: 28, filter: "blur(8px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.72, ease: easeOut },
  },
};

const revealSoft = {
  hidden: { opacity: 0, scale: 0.97, filter: "blur(10px)" },
  show: {
    opacity: 1,
    scale: 1,
    filter: "blur(0px)",
    transition: { duration: 0.8, ease: easeOut },
  },
};

const stagger = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.08,
    },
  },
};

const viewport = { once: true, margin: "-90px" };

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      <section className="hero-grid relative flex min-h-screen flex-col overflow-hidden border-white/10 border-b">
        <motion.div
          className="scanlines pointer-events-none absolute inset-0 opacity-40"
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 6, ease: "linear", repeat: Infinity }}
        />
        <motion.div
          className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-10%,rgba(255,255,255,0.18),transparent_34%),linear-gradient(180deg,rgba(0,0,0,0.22),#000_94%)]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, ease: easeOut }}
        />
        <motion.div
          className="pointer-events-none absolute top-0 left-1/2 h-full w-24 -translate-x-1/2 bg-white/8 blur-3xl"
          animate={{
            x: ["-38vw", "42vw", "-38vw"],
            opacity: [0.08, 0.22, 0.08],
          }}
          transition={{ duration: 9, ease: "easeInOut", repeat: Infinity }}
        />
        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col px-5 sm:px-8 lg:px-10">
          <motion.header
            className="flex items-center justify-between border-white/10 border-b py-5 text-xs uppercase tracking-[0.22em] text-white/55"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: easeOut }}
          >
            <motion.a
              href="#top"
              className="font-bold text-white"
              whileHover={{ letterSpacing: "0.3em" }}
            >
              {developer.name}
            </motion.a>
            <nav className="hidden gap-8 md:flex">
              <a className="transition hover:text-white" href="#about">
                About
              </a>
              <a className="transition hover:text-white" href="#projects">
                Projects
              </a>
              <a className="transition hover:text-white" href="#contact">
                Contact
              </a>
            </nav>
            <motion.a
              className="border border-white/15 px-3 py-2 text-white transition hover:scale-[0.97] hover:border-white"
              href={developer.cv}
              download
              whileHover={{
                scale: 0.97,
                borderColor: "rgba(255,255,255,0.85)",
              }}
              whileTap={{ scale: 0.94 }}
            >
              Download CV
            </motion.a>
          </motion.header>

          <div
            id="top"
            className="grid flex-1 content-center gap-10 py-16 md:grid-cols-[minmax(0,1fr)_320px] md:py-24 lg:grid-cols-[minmax(0,1fr)_360px]"
          >
            <motion.div variants={stagger} initial="hidden" animate="show">
              <motion.p
                className="mb-4 text-sm uppercase tracking-[0.34em] text-white/50"
                variants={revealUp}
              >
                {developer.role} / {developer.location}
              </motion.p>
              <motion.h1
                className="font-display wordmark-shine text-[clamp(4rem,10vw,9rem)] leading-[0.82] tracking-normal"
                variants={revealSoft}
              >
                <span className="block">{developer.firstName}</span>
                <span className="block">{developer.lastName}</span>
              </motion.h1>
              <motion.p
                className="mt-7 max-w-2xl text-balance text-lg text-white/70 leading-8 sm:text-xl"
                variants={revealUp}
              >
                I build fast, durable web products from database schema to
                interaction detail, with a bias for clean systems, sharp
                interfaces, and releases that can survive real users.
              </motion.p>
              <motion.div
                className="mt-9 flex flex-col gap-3 sm:flex-row"
                variants={revealUp}
              >
                <motion.a
                  href={`mailto:${developer.email}`}
                  className="inline-flex items-center justify-center bg-white px-7 py-4 font-bold text-black text-sm uppercase tracking-[0.18em] transition hover:scale-[0.97]"
                  whileHover={{
                    scale: 0.97,
                    boxShadow: "0 0 34px rgba(255,255,255,0.26)",
                  }}
                  whileTap={{ scale: 0.94 }}
                >
                  Start a build
                </motion.a>
                <motion.a
                  href="#projects"
                  className="inline-flex items-center justify-center border border-white/15 px-7 py-4 font-bold text-sm uppercase tracking-[0.18em] text-white transition hover:scale-[0.97] hover:border-white"
                  whileHover={{
                    scale: 0.97,
                    borderColor: "rgba(255,255,255,0.86)",
                  }}
                  whileTap={{ scale: 0.94 }}
                >
                  View projects
                </motion.a>
              </motion.div>
            </motion.div>

            <motion.aside
              className="self-end border border-white/10 bg-black/50"
              initial={{ opacity: 0, x: 24, filter: "blur(10px)" }}
              animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.8, delay: 0.22, ease: easeOut }}
            >
              <div className="border-white/10 border-b p-5 text-xs uppercase tracking-[0.24em] text-white/45">
                Current signal
              </div>
              <div className="grid grid-cols-2">
                {[
                  ["Frontend", "React interfaces, motion, design systems"],
                  ["Backend", "APIs, data models, queues, auth"],
                  ["Delivery", "Testing, deployment, monitoring"],
                  ["Product", "Scoping, iteration, performance"],
                ].map(([title, body], index) => (
                  <motion.div
                    className="min-h-36 border-white/10 border-b p-5 odd:border-r"
                    key={title}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.55,
                      delay: 0.38 + index * 0.08,
                      ease: easeOut,
                    }}
                    whileHover={{ backgroundColor: "rgba(255,255,255,0.045)" }}
                  >
                    <p className="text-xs uppercase tracking-[0.22em] text-white/40">
                      {title}
                    </p>
                    <p className="mt-5 text-sm text-white/74 leading-6">
                      {body}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.aside>
          </div>
        </div>

        <div className="relative z-10 border-white/10 border-t bg-black/78">
          <motion.div
            className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-white/10 px-5 sm:px-8 md:grid-cols-3 md:divide-x md:divide-y-0 lg:px-10"
            variants={stagger}
            initial="hidden"
            animate="show"
          >
            {stats.map(([value, label]) => (
              <motion.div
                className="py-5 md:px-8"
                key={label}
                variants={revealUp}
              >
                <p
                  className={`font-display text-4xl leading-none ${
                    value === "LIVE" ? "text-[var(--live)]" : "text-white"
                  }`}
                >
                  {value}
                </p>
                <p className="mt-2 text-xs uppercase tracking-[0.24em] text-white/45">
                  {label}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section
        id="about"
        className="border-white/10 border-b px-5 py-20 sm:px-8 lg:px-10"
      >
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.7fr_1.3fr]">
          <motion.div
            variants={revealUp}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
          >
            <p className="text-xs uppercase tracking-[0.28em] text-white/45">
              About
            </p>
            <h2 className="font-display mt-4 text-5xl uppercase leading-none sm:text-7xl">
              {developer.name}
            </h2>
          </motion.div>
          <motion.div
            className="border-white/10 border-t pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10"
            variants={revealUp}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
          >
            <p className="max-w-4xl text-2xl text-white/82 leading-10">
              I am a fullstack developer who turns ambiguous product goals into
              usable, maintainable software. My sweet spot is the whole loop:
              modeling the data, shaping the API, building the interface, and
              tightening performance until the experience feels immediate.
            </p>
            <p className="mt-6 max-w-3xl text-white/58 leading-8">
              I like systems that are explicit, accessible, observable, and easy
              for teams to keep improving after launch.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="overflow-hidden border-white/10 border-b py-8">
        <div className="marquee flex w-max gap-3">
          {marqueeStack.map(({ id, item }) => (
            <span
              className="border border-white/12 px-6 py-4 text-sm uppercase tracking-[0.2em] text-white/64 transition hover:border-white hover:text-white"
              key={id}
            >
              {item}
            </span>
          ))}
        </div>
      </section>

      <section
        id="projects"
        className="border-white/10 border-b px-5 py-20 sm:px-8 lg:px-10"
      >
        <div className="mx-auto max-w-7xl">
          <motion.div
            className="mb-10 flex flex-col justify-between gap-5 border-white/10 border-b pb-8 md:flex-row md:items-end"
            variants={revealUp}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
          >
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-white/45">
                Featured projects
              </p>
              <h2 className="font-display mt-4 text-5xl uppercase leading-none sm:text-7xl">
                Selected builds
              </h2>
            </div>
            <p className="max-w-md text-white/55 leading-7">
              Representative product work across operations, commerce, and
              creator tooling.
            </p>
          </motion.div>

          <motion.div
            className="grid gap-4 lg:grid-cols-3"
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
          >
            {projects.map((project, index) => (
              <motion.article
                className="group relative min-h-[430px] overflow-hidden border border-white/10 bg-[#050505] p-6 transition duration-300 hover:border-white/40"
                variants={revealSoft}
                whileHover={{
                  scale: 0.97,
                  borderColor: "rgba(255,255,255,0.42)",
                }}
                whileTap={{ scale: 0.965 }}
                key={project.name}
              >
                <motion.div
                  className="absolute inset-x-8 top-20 h-44 opacity-80 blur-2xl"
                  animate={{ scale: [1, 1.14, 1], opacity: [0.52, 0.86, 0.52] }}
                  transition={{
                    duration: 4.5,
                    delay: index * 0.35,
                    ease: "easeInOut",
                    repeat: Infinity,
                  }}
                  style={{
                    background: `radial-gradient(circle, ${project.glow}, transparent 64%)`,
                  }}
                />
                <div className="relative z-10 flex h-full flex-col">
                  <div className="flex items-center justify-between border-white/10 border-b pb-5">
                    <span className="font-display text-4xl text-white/22">
                      {project.code}
                    </span>
                    <span className="text-xs uppercase tracking-[0.24em] text-[var(--live)]">
                      shipped
                    </span>
                  </div>
                  <div className="my-10 flex aspect-video items-center justify-center border border-white/10 bg-black">
                    <div className="grid h-28 w-48 grid-cols-4 gap-2 p-4">
                      {projectTiles.map((tile, tileIndex) => (
                        <motion.span
                          className="border border-white/15 bg-white/5 group-hover:border-white/40"
                          key={tile}
                          initial={{ opacity: 0.25 }}
                          whileInView={{ opacity: [0.25, 0.9, 0.35] }}
                          viewport={{ once: true }}
                          transition={{
                            duration: 0.9,
                            delay: index * 0.1 + tileIndex * 0.035,
                            ease: "easeOut",
                          }}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-xs uppercase tracking-[0.24em] text-white/42">
                    {project.type}
                  </p>
                  <h3 className="font-display mt-3 text-3xl uppercase leading-none">
                    {project.name}
                  </h3>
                  <p className="mt-5 text-white/64 leading-7">
                    {project.impact}
                  </p>
                  <p className="mt-auto pt-8 text-xs uppercase tracking-[0.22em] text-white/40">
                    {project.tech}
                  </p>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="border-white/10 border-b">
        {socials.map(([label, href, color], i) => (
          <motion.a
            className="group flex items-center justify-between border-white/10 border-b px-5 py-7 transition hover:bg-white hover:text-black sm:px-8 lg:px-10"
            href={href}
            key={label}
            rel="noreferrer"
            target={href.startsWith("mailto:") ? undefined : "_blank"}
            initial={{ opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={viewport}
            transition={{ duration: 0.62, ease: easeOut }}
            whileHover={{ paddingLeft: "3rem", paddingRight: "3rem" }}
          >
            <span className="text-xs uppercase tracking-[0.26em] text-white/35 group-hover:text-black/45">
              {i + 1 < 10 ? `0${i + 1}` : i + 1}
            </span>
            <span
              className="font-display text-4xl uppercase leading-none transition group-hover:translate-x-2 sm:text-6xl"
              style={{ textShadow: `0 0 28px ${color}` }}
            >
              {label}
            </span>
            <span className="text-3xl">↗</span>
          </motion.a>
        ))}
      </section>

      <section id="contact" className="px-5 py-20 sm:px-8 lg:px-10">
        <motion.div
          className="mx-auto grid max-w-7xl gap-10 border border-white/10 p-6 sm:p-10 lg:grid-cols-[1fr_0.7fr]"
          variants={revealSoft}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-white/45">
              Contact
            </p>
            <h2 className="font-display mt-4 max-w-4xl text-5xl uppercase leading-[0.92] sm:text-7xl">
              Ready for the next release.
            </h2>
          </div>
          <div className="flex flex-col justify-end gap-4">
            <motion.a
              className="bg-[var(--live)] px-7 py-4 text-center font-bold text-black text-sm uppercase tracking-[0.18em] transition hover:scale-[0.97]"
              href={`mailto:${developer.email}`}
              whileHover={{
                scale: 0.97,
                boxShadow: "0 0 34px rgba(53,255,114,0.34)",
              }}
              whileTap={{ scale: 0.94 }}
            >
              {developer.email}
            </motion.a>
            <motion.a
              className="border border-white/15 px-7 py-4 text-center font-bold text-sm uppercase tracking-[0.18em] transition hover:scale-[0.97] hover:border-white"
              href={developer.cv}
              download
              whileHover={{
                scale: 0.97,
                borderColor: "rgba(255,255,255,0.85)",
              }}
              whileTap={{ scale: 0.94 }}
            >
              Download CV
            </motion.a>
          </div>
        </motion.div>
      </section>

      <footer className="border-white/10 border-t px-5 py-7 text-xs uppercase tracking-[0.22em] text-white/42 sm:px-8 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span>KUBA MUSIELSKI</span>
          </div>
          <span>© 2026 / Built with Next.js and Tailwind</span>
        </div>
      </footer>
    </main>
  );
}
