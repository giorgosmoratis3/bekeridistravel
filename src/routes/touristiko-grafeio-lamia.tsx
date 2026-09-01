import { createFileRoute, Link } from "@tanstack/react-router";
import { Bus, Clock, MapPin, Phone, Mail, Users, ShieldCheck } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import banner from "@/assets/services-banner.jpg";

const URL = "https://www.bekeridistravel.gr/touristiko-grafeio-lamia";
const TITLE = "Τουριστικά Γραφεία Λαμία | Bekeridis Travel — Ταξιδιωτικό Γραφείο";
const DESC =
  "Τουριστικό & ταξιδιωτικό γραφείο στη Λαμία (Αγριλιά) και στον Δομοκό. Εκδρομές Λαμία, πολυήμερα ταξίδια, ενοικιάσεις λεωφορείων 26–52 θέσεων. Τηλ. 22310 69197.";

export const Route = createFileRoute("/touristiko-grafeio-lamia")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      {
        name: "keywords",
        content:
          "τουριστικά γραφεία Λαμία, τουριστικό γραφείο Λαμία, ταξιδιωτικά γραφεία Λαμία, ταξιδιωτικό γραφείο Λαμία, πρακτορείο ταξιδιών Λαμία, εκδρομές Λαμία, Φθιώτιδα",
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
          "@type": "TravelAgency",
          "@id": `${URL}#lamia`,
          name: "Bekeridis Travel — Τουριστικό Γραφείο Λαμία",
          description: DESC,
          url: URL,
          telephone: ["+302231069197", "+306977651811"],
          email: "bekeridistravel@yahoo.gr",
          priceRange: "€€",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Αγριλιά",
            addressLocality: "Λαμία",
            addressRegion: "Φθιώτιδα",
            postalCode: "35100",
            addressCountry: "GR",
          },
          areaServed: [
            { "@type": "City", name: "Λαμία" },
            { "@type": "AdministrativeArea", name: "Φθιώτιδα" },
            { "@type": "AdministrativeArea", name: "Στερεά Ελλάδα" },
          ],
          openingHours: "Mo-Sa 08:00-14:00, Mo-Sa 17:00-20:00",
          parentOrganization: { "@id": "https://www.bekeridistravel.gr/#organization" },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Αρχική", item: "https://www.bekeridistravel.gr/" },
            { "@type": "ListItem", position: 2, name: "Τουριστικό Γραφείο Λαμία", item: URL },
          ],
        }),
      },
    ],
  }),
  component: LamiaAgencyPage,
});

const SERVICES = [
  {
    icon: Bus,
    title: "Ενοικίαση λεωφορείου στη Λαμία",
    desc: "Στόλος 26, 30, 35, 51 και 52 θέσεων για σχολικές, εταιρικές, συλλογικές και ιδιωτικές μετακινήσεις από και προς τη Λαμία.",
  },
  {
    icon: MapPin,
    title: "Ημερήσιες εκδρομές από Λαμία",
    desc: "Μετέωρα, Πήλιο, Ναύπακτος, Αράχωβα, Θεσσαλονίκη και προσκυνηματικές εκδρομές με αναχωρήσεις από Λαμία και Δομοκό.",
  },
  {
    icon: Users,
    title: "Πολυήμερα & ομαδικά ταξίδια",
    desc: "Οργανωμένα ταξίδια σε Ελλάδα και εξωτερικό για συλλόγους, σχολεία και παρέες, με πλήρη οργάνωση διαμονής και προγράμματος.",
  },
  {
    icon: ShieldCheck,
    title: "Ξενοδοχεία & ξεναγήσεις",
    desc: "Κρατήσεις καταλυμάτων, ξεναγήσεις και υποστήριξη πριν και κατά τη διάρκεια του ταξιδιού από έμπειρη τοπική ομάδα.",
  },
];

function LamiaAgencyPage() {
  return (
    <PageShell>
      <section className="relative min-h-[45vh] md:min-h-[55vh] flex items-center justify-center overflow-hidden">
        <img
          src={banner}
          alt="Τουριστικό γραφείο Bekeridis Travel στη Λαμία Φθιώτιδας"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-ink/65" />
        <div className="relative z-10 text-center px-6 max-w-3xl">
          <p className="font-display text-xs tracking-[0.4em] text-brand mb-4">ΛΑΜΙΑ · ΦΘΙΩΤΙΔΑ</p>
          <h1 className="font-display text-3xl md:text-5xl font-bold text-white tracking-wide">
            Τουριστικά Γραφεία Λαμία — Bekeridis Travel
          </h1>
          <p className="mt-5 text-white/85 text-sm md:text-base leading-relaxed">
            Γραφείο γενικού τουρισμού με έδρα τη Φθιώτιδα και υποκατάστημα στη Λαμία. Εκδρομές,
            ταξίδια και ενοικιάσεις λεωφορείων από το 1965.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="font-display text-2xl md:text-4xl font-bold text-ink tracking-wide">
            Το ταξιδιωτικό γραφείο μας στη Λαμία
          </h2>
          <div className="mt-4 h-[3px] w-16 bg-brand" />
          <div className="mt-6 space-y-4 text-ink/75 text-sm md:text-base leading-relaxed">
            <p>
              Η <strong>Bekeridis Travel</strong> είναι οικογενειακή επιχείρηση τουρισμού και
              οδικών μεταφορών που δραστηριοποιείται στη Φθιώτιδα από το 1965. Το γραφείο μας στη
              Λαμία (Αγριλιά) εξυπηρετεί καθημερινά ταξιδιώτες, σχολεία, συλλόγους και επιχειρήσεις
              της πόλης και όλης της Στερεάς Ελλάδας.
            </p>
            <p>
              Αναλαμβάνουμε <strong>εκδρομές από τη Λαμία</strong> — ημερήσιες, πολυήμερες και
              προσκυνηματικές — καθώς και ταξίδια στο εξωτερικό, ενοικιάσεις πούλμαν και μεταφορές
              με ιδιόκτητο στόλο λεωφορείων 26 έως 52 θέσεων. Κάθε πρόγραμμα σχεδιάζεται από την
              ομάδα μας και συνοδεύεται από έμπειρους οδηγούς και συνοδούς.
            </p>
            <p>
              Λειτουργούμε με αριθμό ΜΗ.Τ.Ε. 1353E60000008901 ως γραφείο γενικού τουρισμού.
            </p>
          </div>
        </div>
      </section>

      <section className="pb-16 md:pb-24">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="font-display text-2xl md:text-4xl font-bold text-ink tracking-wide text-center">
            Υπηρεσίες για τη Λαμία και τη Φθιώτιδα
          </h2>
          <div className="mx-auto mt-4 h-[3px] w-16 bg-brand" />
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {SERVICES.map((s) => (
              <div key={s.title} className="border border-ink/10 p-6 md:p-8 bg-white reveal">
                <s.icon className="text-brand" size={26} />
                <h3 className="mt-4 font-display text-lg md:text-xl font-bold text-ink">{s.title}</h3>
                <p className="mt-3 text-ink/70 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-20 md:pb-28">
        <div className="mx-auto max-w-4xl px-6 grid gap-8 md:grid-cols-2">
          <div className="border border-ink/10 p-6 md:p-8">
            <h2 className="font-display text-xl font-bold text-ink">Γραφείο Λαμίας</h2>
            <ul className="mt-4 space-y-3 text-sm text-ink/75">
              <li className="flex gap-3">
                <MapPin size={18} className="text-brand shrink-0" /> Αγριλιά, Λαμία, Φθιώτιδα
              </li>
              <li className="flex gap-3">
                <Phone size={18} className="text-brand shrink-0" />
                <a href="tel:+302231069197" className="hover:text-brand">22310 69197</a>
              </li>
              <li className="flex gap-3">
                <Phone size={18} className="text-brand shrink-0" />
                <a href="tel:+306977651811" className="hover:text-brand">6977 651 811</a>
              </li>
              <li className="flex gap-3">
                <Mail size={18} className="text-brand shrink-0" />
                <a href="mailto:bekeridistravel@yahoo.gr" className="hover:text-brand">
                  bekeridistravel@yahoo.gr
                </a>
              </li>
              <li className="flex gap-3">
                <Clock size={18} className="text-brand shrink-0" /> Δευ–Σάβ 08:00–14:00 &amp; 17:00–20:00
              </li>
            </ul>
          </div>
          <div className="border border-ink/10 p-6 md:p-8 flex flex-col justify-between">
            <div>
              <h2 className="font-display text-xl font-bold text-ink">Σχεδιάστε το ταξίδι σας</h2>
              <p className="mt-3 text-sm text-ink/70 leading-relaxed">
                Δείτε τις προγραμματισμένες εκδρομές μας ή ζητήστε προσφορά για ιδιωτική εκδρομή και
                ενοικίαση λεωφορείου από τη Λαμία.
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/ekdromes-lamia"
                className="inline-flex items-center px-5 py-3 bg-brand text-brand-foreground font-display text-xs tracking-[0.2em]"
              >
                ΕΚΔΡΟΜΕΣ ΛΑΜΙΑ
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center px-5 py-3 border border-ink/20 text-ink font-display text-xs tracking-[0.2em] hover:border-brand hover:text-brand"
              >
                ΕΠΙΚΟΙΝΩΝΙΑ
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
