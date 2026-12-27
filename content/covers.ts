/** Colour identity and cover note for each project. `parts` are the labels that light up on its 3D object. `bg`, `ink` and `mark` are used on its cover and case study. */
export type Theme = { bg: string; ink: string; mark: string; note: string; parts?: string[] };

export const themes: Record<string, Theme> = {
  "future-face-global-2024": { bg: "#f0693a", ink: "#260a10", mark: "#ffe4d2", note: "Five runways, one for each workstream, all leading to one event.", parts: ["Talent", "Production", "Marketing", "Logistics", "Sponsorship"] },
  "lanre-da-silva-ajayi-ss25": { bg: "#e9c9d6", ink: "#3a0f2c", mark: "#9b2257", note: "One curtain in three widths. Each stage depended on the one before it.", parts: ["Fittings", "Rehearsals", "Show day"] },
  "tiffany-amber-at-25": { bg: "#f0ae2b", ink: "#2b1507", mark: "#7d3f00", note: "Twenty-five rings, one for each year being celebrated." },
  "carenestpro-connect": { bg: "#17504b", ink: "#effaf5", mark: "#8fe0c4", note: "Four workstreams, aligned around one launch.", parts: ["Product", "Marketing", "Training", "Operations"] },
  "leisure-sports-park": { bg: "#cbdf6a", ink: "#1a270f", mark: "#3f6a1f", note: "Eleven business units settle onto one shared operating base.", parts: ["Eleven business units", "One shared base"] },
  "maison-prive": { bg: "#5b1728", ink: "#fdeee0", mark: "#eba57f", note: "Six covered plates, one for each supplier market.", parts: ["Turkey", "China", "Spain", "Italy", "Thailand", "Dubai, UAE"] },
  "mvg-entertainment": { bg: "#28175a", ink: "#f2edff", mark: "#ff8dbb", note: "A waveform in three parts, for a three-month contract.", parts: ["November", "December", "January"] },
  "beth-model-management": { bg: "#d8d2cb", ink: "#241a1f", mark: "#6d4c43", note: "Five sheets, one for each step from research to revision.", parts: ["Structured research", "Organise findings", "Draft materials", "Executive review", "Coordinate revisions"] },
  "rooted-journeys": { bg: "#a3cdea", ink: "#0d2740", mark: "#0b5688", note: "Nine stops for nine inquiry fields, then two people are notified.", parts: ["Nine inquiry fields", "Two people notified"] },
};
export const fallback: Theme = { bg: "#cfc3da", ink: "#1f1129", mark: "#6b2f73", note: "" };
export const themeOf = (slug: string) => themes[slug] ?? fallback;
export const themeVars = (slug: string) => { const t = themeOf(slug); return { "--bg": t.bg, "--fg": t.ink, "--mark": t.mark } as React.CSSProperties; };
