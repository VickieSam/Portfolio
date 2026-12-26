/** Colour identity and cover note for each project. `bg`, `ink` and `mark` are used on its cover and case study. */
export type Theme = { bg: string; ink: string; mark: string; note: string };

export const themes: Record<string, Theme> = {
  "future-face-global-2024": { bg: "#f0693a", ink: "#260a10", mark: "#ffe4d2", note: "Cover: five bands, one for each workstream." },
  "lanre-da-silva-ajayi-ss25": { bg: "#e9c9d6", ink: "#3a0f2c", mark: "#9b2257", note: "Cover: pleats, for a runway collection." },
  "tiffany-amber-at-25": { bg: "#f0ae2b", ink: "#2b1507", mark: "#7d3f00", note: "Cover: twenty-five rings, one for each year." },
  "carenestpro-connect": { bg: "#17504b", ink: "#effaf5", mark: "#8fe0c4", note: "Cover: four nested arcs, one for each workstream." },
  "leisure-sports-park": { bg: "#cbdf6a", ink: "#1a270f", mark: "#3f6a1f", note: "Cover: eleven blocks, one for each business unit." },
  "maison-prive": { bg: "#5b1728", ink: "#fdeee0", mark: "#eba57f", note: "Cover: six settings, one for each supplier market." },
  "mvg-entertainment": { bg: "#28175a", ink: "#f2edff", mark: "#ff8dbb", note: "Cover: a waveform in three parts, for a three-month contract." },
  "beth-model-management": { bg: "#d8d2cb", ink: "#241a1f", mark: "#6d4c43", note: "Cover: five sheets, one for each step from research to revision." },
  "rooted-journeys": { bg: "#a3cdea", ink: "#0d2740", mark: "#0b5688", note: "Cover: nine stops for nine inquiry fields, then two people notified." },
};
export const fallback: Theme = { bg: "#cfc3da", ink: "#1f1129", mark: "#6b2f73", note: "" };
export const themeOf = (slug: string) => themes[slug] ?? fallback;
export const themeVars = (slug: string) => { const t = themeOf(slug); return { "--bg": t.bg, "--fg": t.ink, "--mark": t.mark } as React.CSSProperties; };
