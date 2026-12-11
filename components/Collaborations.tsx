import Image from "next/image";

const partners = [
  {
    name: "The OG Chaos Co.",
    href: "https://enterchaos.vicinix.co.in/",
    logo: "chaos.jpg",
    backdrop: "from-fuchsia-950 to-black",
    story: "An event starts long before the doors open. Since our launch, we’ve teamed up with The OG Chaos Co., the event management crew powering the technology behind this collaboration.",
  },
  {
    name: "Triple Zero One Run Club",
    href: "https://triple01club.vicinix.co.in/",
    logo: "run-club.png",
    backdrop: "from-blue-950 to-slate-900",
    story: "Running may be an individual sport, but a club gives people a reason to show up together. Triple Zero One Run Club brought that community to our partnership and powered the technology behind it.",
  },
];

export default function Collaborations() {
  return (
    <section id="collaborations" aria-labelledby="collaborations-title" className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8">
      <h2 id="collaborations-title" className="mb-8 font-serif text-3xl font-bold sm:text-4xl">Our collaborations</h2>
      <div className="grid gap-6 md:grid-cols-2">
        {partners.map(({ name, href, logo, backdrop, story }) => (
          <article key={name} className="overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-lg">
            <div aria-hidden="true" className={`flex items-center justify-center gap-4 bg-gradient-to-br py-10 sm:gap-8 ${backdrop}`}>
              <Image src="/images/partners/vicinix.webp" alt="" width={104} height={104} className="size-24 -rotate-3 rounded-2xl bg-white object-contain p-2 shadow-xl" />
              <span className="text-3xl font-light text-white/80">×</span>
              <Image src={`/images/partners/${logo}`} alt="" width={104} height={104} className="size-24 rotate-3 rounded-2xl object-contain shadow-xl motion-safe:animate-[partner-float_4s_ease-in-out_1]" />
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
