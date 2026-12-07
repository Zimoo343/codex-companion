import type { Origin } from "./context.ts";

// The seven artifacts in the Monument of Triumph sandbox. Neither the manifest nor the
// Compendium lists artifacts as objects, only their perks, so this is curated data
// supplied by the project owner and dated. It is not Bungie text.

export type Artifact = {
  name: string;
  era: string;
  elements: string[];
  weapons: string[];
};

export const ARTIFACTS: Artifact[] = [
  {
    name: "NPA Repulsion Regulator",
    era: "Season of the Deep",
    elements: ["Arc", "Void", "Strand"],
    weapons: ["Glaives", "Auto Rifles"],
  },
  {
    name: "Queensfoil Censer",
    era: "Season of the Wish",
    elements: ["Solar", "Stasis", "Strand"],
    weapons: ["Rocket Launchers", "Grenades"],
  },
  {
    name: "Hunter's Journal",
    era: "Episode: Echoes",
    elements: ["Prismatic", "Solar", "Arc", "Void"],
    weapons: ["Swords", "Snipers", "Auto Rifles"],
  },
  {
    name: "Tablet of Ruin",
    era: "Episode: Heresy",
    elements: ["Arc", "Strand", "Void", "Prismatic"],
    weapons: ["Fusion Rifles", "Glaives", "Trace Rifles"],
  },
  {
    name: "Slayer Baron Apothecary Satchel",
    era: "Episode: Revenant",
    elements: ["Stasis", "Void", "Arc"],
    weapons: ["Grenade Launchers", "Shotguns"],
  },
  {
    name: "Implement of Curiosity",
    era: "Edge of Fate",
    elements: ["Solar", "Stasis", "Strand", "Kinetic"],
    weapons: ["Bows", "Swords", "Micro-Missiles"],
  },
  {
    name: "Encrypted Data Disk",
    era: "Renegades",
    elements: ["Kinetic", "Void", "Arc"],
    weapons: ["Swords", "Snipers", "Machine Guns"],
  },
];

const AS_OF = "Monument of Triumph, 2026";

export function queryArtifacts(question: string): { text: string; origins: Origin[] } {
  if (!/\bartifact/i.test(question)) return { text: "", origins: [] };

  const lower = question.toLowerCase();
  const named = ARTIFACTS.filter((artifact) => lower.includes(artifact.name.toLowerCase()));
  const selected = named.length > 0 ? named : ARTIFACTS;

  const lines = selected.map(
    (artifact) =>
      `${artifact.name} (${artifact.era}): boosts ${artifact.elements.join(", ")}; favours ${artifact.weapons.join(", ")}`,
  );

  return {
    text: `Artifacts in the current sandbox (curated, ${AS_OF}):\n${lines.join("\n")}\nThis list is curated from community reporting, not Bungie manifest data.`,
    origins: [
      {
        title: "Artifacts (current sandbox)",
        sourceName: "Curated notes",
        url: "https://github.com/Zimoo343/codex-companion",
      },
    ],
  };
}
