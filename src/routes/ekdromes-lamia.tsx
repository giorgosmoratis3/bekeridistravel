import { createFileRoute, Link } from "@tanstack/react-router";
import { Clock, MapPin, Phone } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { fetchExcursions, type Excursion } from "@/lib/excursions";
import banner from "@/assets/destination-meteora.jpg";

const URL = "https://www.bekeridistravel.gr/ekdromes-lamia";
const TITLE = "Εκδρομές Λαμία | Ημερήσιες & Πολυήμερες — Bekeridis Travel";
const DESC =
  "Εκδρομές από Λαμία: ημερήσιες, πολυήμερες και προσκυνηματικές με πούλμαν. Μετέωρα, Πήλιο, νησιά, εξωτερικό. Δείτε το πρόγραμμα εκδρομών & κλείστε θέση.";

export const Route = createFileRoute("/ekdromes-lamia")({
  loader: async () => ({ excursions: await fetchExcursions() }),
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      {
        name: "keywords",
        content:
          "εκδρομές Λαμία, εκδρομές από Λαμία, ημερήσιες εκδρομές Λαμία, πολυήμερες εκδρομές Λαμία, προσκυνηματικές εκδρομές Φθιώτιδα, πρόγραμμα εκδρομών Λαμία",
      },
      { name: "geo.region", content: "GR-06" },
      { name: "geo.placename", content: "Λαμία, Φθιώτιδα" },
      { property: "og:type", content: "website" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:url", content: URL },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESC },
    ],
    links: [{ rel: "canonical", href: URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Αρχική", item: "https://www.bekeridistravel.gr/" },
            { "@type": "ListItem", position: 2, name: "Εκδρομές Λαμία", item: URL },
          ],
        }),
      },
    ],
  }),
  component: EkdromesLamiaPage,
});

function EkdromesLamiaPage() {
  const { excursions } = Route.useLoaderData();
  const list: Excursion[] = excursions.slice(0, 9);

  return (
    <PageShell>
      <section className="relative min-h-[45vh] md:min-h-[55vh] flex items-center justify-center overflow-hidden">
        <img
          src={banner}
          alt="Εκδρομές από Λαμία με πούλμαν της Bekeridis Travel"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-ink/65" />
        <div className="relative z-10 text-center px-6 max-w-3xl">
          <p className="font-display text-xs tracking-[0.4em] text-brand mb-4">ΑΝΑΧΩΡΗΣΕΙΣ ΑΠΟ ΛΑΜΙΑ</p>
          <h1 className="font-display text-3xl md:text-5xl font-bold text-white tracking-wide">
            Εκδρομές Λαμία
          </h1>
          <p className="mt-5 text-white/85 text-sm md:text-base leading-relaxed">
            Ημερήσιες, πολυήμερες και προσκυνηματικές εκδρομές με άνετα πούλμαν, από το ταξιδιωτικό
            γραφείο Bekeridis Travel σε Λαμία και Δομοκό.
          </p>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="mx-auto max-w-4xl px-6 text-ink/75 text-sm md:text-base leading-relaxed space-y-4">
          <p>
            Οργανώνουμε <strong>εκδρομές από τη Λαμία</strong> σε όλη την Ελλάδα και το εξωτερικό.
            Οι αναχωρήσεις γίνονται από κεντρικά σημεία της πόλης, με ιδιόκτητα λεωφορεία 26 έως 52
            θέσεων και έμπειρους οδηγούς. Κάθε εκδρομή περιλαμβάνει αναλυτικό πρόγραμμα,
            προγραμματισμένες στάσεις και συνοδό όπου απαιτείται.
          </p>
          <p>
            Δημοφιλείς προορισμοί για ημερήσιες εκδρομές από Λαμία: Μετέωρα, Πήλιο, Ναύπακτος,
            Αράχωβα και Δελφοί, Θεσσαλονίκη, καθώς και προσκυνηματικές εκδρομές σε Παναγία
            Προυσιώτισσα και Τήνο. Για συλλόγους, σχολεία και παρέες διοργανώνουμε εκδρομές κατά
            παραγγελία με πρόγραμμα προσαρμοσμένο στις ανάγκες σας.
          </p>
        </div>
      </section>

      {list.length > 0 && (
        <section className="pb-16 md:pb-24">
          <div className="mx-auto max-w-6xl px-6">
            <h2 className="font-display text-2xl md:text-4xl font-bold text-ink tracking-wide text-center">
              Δημοφιλείς εκδρομές μας
            </h2>
            <div className="mx-auto mt-4 h-[3px] w-16 bg-brand" />
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {list.map((e) => (
                <article key={e.id} className="border border-ink/10 bg-white overflow-hidden reveal">
                  {e.image_url && (
                    <img
                      src={e.image_url}
                      alt={`Εκδρομή από Λαμία — ${e.title}`}
                      loading="lazy"
                      className="w-full h-48 object-cover"
                    />
                  )}
                  <div className="p-6">
                    <h3 className="font-display text-lg font-bold text-ink">{e.title}</h3>
                    <div className="mt-3 flex flex-wrap gap-4 text-xs text-ink/60">
                      {e.location && (
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin size={14} className="text-brand" /> {e.location}
                        </span>
                      )}
                      {e.duration && (
                        <span className="inline-flex items-center gap-1.5">
                          <Clock size={14} className="text-brand" /> {e.duration}
                        </span>
                      )}
                    </div>
                    {e.description && (
                      <p className="mt-3 text-sm text-ink/70 leading-relaxed line-clamp-4">
                        {e.description}
                      </p>
                    )}
                  </div>
                </article>
              ))}
            </div>
            <div className="mt-10 text-center">
              <Link
                to="/excursions"
                className="inline-flex items-center px-6 py-3 bg-brand text-brand-foreground font-display text-xs tracking-[0.2em]"
              >
                ΟΛΟ ΤΟ ΠΡΟΓΡΑΜΜΑ ΕΚΔΡΟΜΩΝ
              </Link>
            </div>
          </div>
        </section>
      )}

      <section className="pb-20 md:pb-28">
        <div className="mx-auto max-w-4xl px-6 border border-ink/10 p-6 md:p-8 text-center">
          <h2 className="font-display text-xl md:text-2xl font-bold text-ink">
            Κρατήσεις & πληροφορίες
          </h2>
          <p className="mt-3 text-sm text-ink/70">
            Γραφείο Λαμίας: Αγριλιά · Δευ–Σάβ 08:00–14:00 &amp; 17:00–20:00
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a
              href="tel:+302231069197"
              className="inline-flex items-center gap-2 px-5 py-3 bg-brand text-brand-foreground font-display text-xs tracking-[0.2em]"
            >
              <Phone size={14} /> 22310 69197
            </a>
            <Link
              to="/touristiko-grafeio-lamia"
              className="inline-flex items-center px-5 py-3 border border-ink/20 text-ink font-display text-xs tracking-[0.2em] hover:border-brand hover:text-brand"
            >
              ΤΟ ΓΡΑΦΕΙΟ ΜΑΣ ΣΤΗ ΛΑΜΙΑ
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
