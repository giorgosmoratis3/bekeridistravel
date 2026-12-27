import { supabase } from "@/integrations/supabase/client";

export type ExcursionKind = "ready" | "custom";

export type Excursion = {
  id: string;
  kind: ExcursionKind;
  name: string;
  date_label: string | null;
  tag: string;
  duration: string;
  location: string;
  description: string;
  image_url: string;
  sort_order: number;
  published: boolean;
};

// Original programme entries, shown publicly only while the database is unreachable.
const row = (
  kind: ExcursionKind,
  name: string,
  date: string | null,
  tag: string,
  duration: string,
  location: string,
  description: string,
  image: string,
  sort_order: number,
): Excursion => ({
  id: `fallback-${kind}-${sort_order}`,
  kind,
  name,
  // Old dates are kept but marked as the previous programme, not confirmed departures.
  date_label: date ? `Προηγ. πρόγραμμα · ${date}` : null,
  tag,
  duration,
  location,
  description,
  image_url: `/excursions/${image}`,
  sort_order,
  published: true,
});

const ON_REQUEST = "Κατ' επιλογή";

export const FALLBACK_EXCURSIONS: Excursion[] = [
  row("ready", "Τρίκερι", "23 Μαΐου", "Μονοήμερη Οδική", "1 ημέρα", "Τρίκερι, Πήλιο", "Μονοήμερη οδική εκδρομή στο γραφικό Τρίκερι του Πηλίου, με χρόνο για περίπατο και γεύμα δίπλα στη θάλασσα.", "excursion-trikeri.jpg", 10),
  row("ready", "Παναγία Προυσιώτισσα", "7 Ιουνίου", "Προσκύνημα", "1 ημέρα", "Ευρυτανία", "Μονοήμερη οδική εκδρομή — επίσκεψη στο ιστορικό μοναστήρι της Παναγίας Προυσιώτισσας στα βουνά της Ευρυτανίας.", "excursion-prousiotissa.jpg", 20),
  row("ready", "Τήνος", "30 – 31 Αυγούστου", "Διήμερη", "2 ημέρες", "Τήνος", "Διήμερη εκδρομή στο νησί της Τήνου, με προσκύνημα στην Παναγία και ελεύθερο χρόνο στη Χώρα.", "excursion-tinos.jpg", 30),
  row("ready", "Τήνος — Προσκύνημα & Περιήγηση", "16 – 17 Σεπτεμβρίου", "Διήμερη Προσκυνηματική", "2 ημέρες", "Τήνος", "Ταξίδι με καράβι · Προσκύνημα Αγίας Πελαγίας · Περιήγηση στο νησί με έμπειρους συνοδούς.", "excursion-tinos-pilgrimage.jpg", 40),
  row("custom", "Αθήνα", null, "City Break", ON_REQUEST, "Αττική", "City break στην πρωτεύουσα: Ακρόπολη, Πλάκα, μουσεία και shopping. Διοργανώνουμε το πρόγραμμα σύμφωνα με τις ανάγκες σας.", "destination-athens.jpg", 10),
  row("custom", "Ευρώπη", null, "Εξωτερικό", ON_REQUEST, "Κεντρική Ευρώπη", "Οργανωμένα ταξίδια σε μεγάλους ευρωπαϊκούς προορισμούς με αεροπορικά εισιτήρια, ξενοδοχεία και ξεναγήσεις της επιλογής σας.", "service-trips.jpg", 20),
  row("custom", "Νησιά Αιγαίου", null, "Πολυήμερο", ON_REQUEST, "Κυκλάδες", "Πολυήμερη απόδραση στα ομορφότερα νησιά του Αιγαίου με διαμονή, μεταφορές και επιλεγμένες ξεναγήσεις στα μέτρα σας.", "destination-island.jpg", 30),
  row("custom", "Μετέωρα", null, "Ημερήσια Εκδρομή", ON_REQUEST, "Καλαμπάκα", "Επίσκεψη στα μοναστήρια των Μετεώρων με ξενάγηση. Διοργανώνουμε την εκδρομή την ημερομηνία που σας εξυπηρετεί.", "destination-meteora.jpg", 40),
  row("custom", "Ορεινά Χωριά", null, "Φύση", ON_REQUEST, "Πήλιο", "Διαδρομή στα γραφικά ορεινά χωριά με γεύμα σε παραδοσιακή ταβέρνα και περίπατο στη φύση.", "destination-village.jpg", 50),
  row("custom", "Πήλιο & Παραλίες", null, "Σαββατοκύριακο", ON_REQUEST, "Μαγνησία", "Απόδραση στο Πήλιο με στάσεις σε γραφικά χωριά, μοναδικές παραλίες και γεύσεις της παραδοσιακής κουζίνας.", "excursion-pelion.jpg", 60),
  row("custom", "Προσκυνηματικά", null, "Θρησκευτικός Τουρισμός", ON_REQUEST, "Ελλάδα", "Οργανωμένα προσκυνήματα σε σημαντικά μοναστήρια και ιερούς τόπους της Ελλάδας με έμπειρους συνοδούς.", "excursion-prousiotissa.jpg", 70),
  row("custom", "Θεσσαλονίκη", null, "City Break", ON_REQUEST, "Μακεδονία", "Διήμερη ή τριήμερη απόδραση στη συμπρωτεύουσα: παραλιακή, Άνω Πόλη, μουσεία και αυθεντική γαστρονομία.", "excursion-thessaloniki.jpg", 80),
  row("custom", "Επτάνησα", null, "Πολυήμερο", ON_REQUEST, "Ιόνιο", "Πολυήμερη εκδρομή σε Κέρκυρα, Λευκάδα ή Κεφαλονιά με μεταφορά, διαμονή και ξεναγήσεις στα ομορφότερα σημεία.", "excursion-ionian.jpg", 90),
  row("custom", "Σχολικές Εκδρομές", null, "Ομαδικό", ON_REQUEST, "Πανελλαδικά", "Ασφαλείς και οργανωμένες σχολικές εκδρομές με έμπειρους οδηγούς και συνοδούς, σχεδιασμένες για κάθε ηλικία.", "excursion-school.jpg", 100),
].sort((a, b) => a.sort_order - b.sort_order);

export const isFallback = (list: Excursion[]) => list.some((e) => e.id.startsWith("fallback-"));

/**
 * Decides what a finished query shows. The fallback is used only on the public
 * list and only when the database could not be reached (no response or a 5xx);
 * a successful empty result stays empty and the admin list never gets it.
 */
export function resolveExcursions(
  result: { data: Excursion[] | null; failed: boolean; status: number },
  includeUnpublished: boolean,
): Excursion[] {
  if (!result.failed) return result.data ?? [];
  const unavailable = result.status === 0 || result.status >= 500;
  return unavailable && !includeUnpublished ? FALLBACK_EXCURSIONS : [];
}

export async function fetchExcursions(includeUnpublished = false): Promise<Excursion[]> {
  let query = supabase
    .from("excursions")
    .select(
      "id,kind,name,date_label,tag,duration,location,description,image_url,sort_order,published",
    )
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: true });

  if (!includeUnpublished) query = query.eq("published", true);

  try {
    const { data, error, status } = await query;
    if (error) console.error("[excursions] load failed", status, error.message);
    return resolveExcursions(
      { data: data as Excursion[] | null, failed: !!error, status },
      includeUnpublished,
    );
  } catch (err) {
    console.error("[excursions] load threw", err);
    return resolveExcursions({ data: null, failed: true, status: 0 }, includeUnpublished);
  }
}
