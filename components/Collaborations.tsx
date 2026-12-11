import Image from "next/image";
import chaosPoster from "@/public/images/partners/og-chaos-collaboration.webp";
import runClubPoster from "@/public/images/partners/run-club-collaboration.webp";

const partners = [
  {
    name: "The OG Chaos Co.",
    href: "https://enterchaos.vicinix.co.in/",
    poster: chaosPoster,
    posterAlt: "Vicinix and The OG Chaos Co. collaboration poster showing a crew member overlooking a live concert.",
    backdrop: "bg-[#030306]",
    story: "Vicinix is the tech and social partner for The OG Chaos Co., managing event technology, ticketing, and social media.",
  },
  {
    name: "Triple Zero One Run Club",
    href: "https://triple01club.vicinix.co.in/",
    poster: runClubPoster,
    posterAlt: "Vicinix and Triple Zero One Run Club collaboration poster showing four runners on a hill road at sunrise.",
    backdrop: "bg-slate-900",
    story: "Vicinix is the tech partner for Triple Zero One Run Club, powering the club’s website and digital experience.",
  },
];

export default function Collaborations() {
  return (
    <section id="collaborations" aria-labelledby="collaborations-title" className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8">
      <h2 id="collaborations-title" className="mb-8 font-serif text-3xl font-bold sm:text-4xl">Our collaborations</h2>
      <div className="grid gap-6 md:grid-cols-2">
        {partners.map(({ name, href, poster, posterAlt, backdrop, story }) => (
          <article key={name} className="overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-lg">
            <div className={backdrop}>
              <Image
                src={poster}
                alt={posterAlt}
                sizes="(max-width: 360px) calc(100vw - 2.5rem), 320px"
                className="mx-auto block h-auto w-full max-w-xs"
              />
            </div>
            <div className="p-6 sm:p-8">
              <h3 className="font-serif text-2xl font-bold">Vicinix × {name}</h3>
              <p className="mt-3 leading-relaxed text-[var(--text-muted)]">{story}</p>
              <a href={href} className="mt-4 inline-flex min-h-11 items-center gap-2 font-semibold underline underline-offset-4">
                Visit {name} <span aria-hidden="true">↗</span>
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
