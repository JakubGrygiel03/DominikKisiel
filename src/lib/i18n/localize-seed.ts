/**
 * Runtime PL → EN mapping for seed fields that are stored as a single
 * shared string (tag, subtitle, lineup, project_name) rather than PL/EN pairs.
 */
const PHRASE_MAP: Array<[string, string]> = [
  ["NA ZAPYTANIE", "ON REQUEST"],
  ["Nowe Trio", "New Trio"],
  ["Solo Piano + Warsztaty", "Solo Piano + Workshops"],
  ["nominacja Fryderyk", "Fryderyk nominee"],
  ["klarnet basowy, flety", "bass clarinet, flutes"],
  ["saksofony sopranowy i tenorowy", "soprano & tenor saxophones"],
  ["fortepian, perkusja, głos", "piano, percussion, voice"],
  ["Nowy projekt triowy — zastąpił dawny duet Delta Scuti", "New trio project — replaced the former Delta Scuti duo"],
  ["Nowy projekt triowy", "New trio project"],
  ["nowy projekt triowy", "new trio project"],
  ["zastąpił dawny duet", "replaced the former duo"],
  ["Akademia Muzyczna w Gdańsku", "Academy of Music in Gdańsk"],
  ["warsztaty improwizacji, wykłady, masterclasses", "improvisation workshops, lectures, masterclasses"],
  ["fortepian", "piano"],
  ["wibrafon", "vibraphone"],
  ["perkusja", "drums"],
  ["kontrabas", "double bass"],
  ["Warsztaty", "Workshops"],
];

export function localizeSeedText(value: string, lang: "pl" | "en"): string {
  if (lang === "pl" || !value) return value;
  let out = value;
  for (const [pl, en] of PHRASE_MAP) {
    out = out.split(pl).join(en);
  }
  return out;
}
