import type { Origin } from "./context.ts";

// Checkpoints are other players' live sessions. We do not hold checkpoint data, so the
// honest answer is a handoff to the community services that list who is hosting what.

type Channel = { handle: string; url: string; focus: string };

const CHANNELS: Channel[] = [
  {
    handle: "d2checkpoints",
    url: "https://www.twitch.tv/d2checkpoints",
    focus: "raids and dungeons, general checkpoint sharing",
  },
  {
    handle: "destinycheckpointbot",
    url: "https://www.twitch.tv/destinycheckpointbot",
    focus: "raid and dungeon checkpoints via queue",
  },
  {
    handle: "d2chests",
    url: "https://www.twitch.tv/d2chests",
    focus: "chests in specific activities",
  },
  {
    handle: "TravelersChosenTeam",
    url: "https://www.twitch.tv/TravelersChosenTeam",
    focus: "checkpoints across raids, dungeons and activities",
  },
  {
    handle: "LuckBot9",
    url: "https://www.twitch.tv/LuckBot9",
    focus: "checkpoint sharing via queue",
  },
  {
    handle: "D2Campaigns",
    url: "https://www.twitch.tv/D2Campaigns",
    focus: "campaign checkpoints",
  },
  {
    handle: "icebreakercatty",
    url: "https://www.twitch.tv/icebreakercatty",
    focus: "the Icebreaker exotic catalyst quest",
  },
];

const CHECKPOINT = /\bcheckpoint\b|\bcp\b|shuro chi/i;
const GENERAL = ["d2checkpoints", "destinycheckpointbot", "TravelersChosenTeam", "LuckBot9"];

export function queryCheckpoints(question: string): { text: string; origins: Origin[] } {
  if (!CHECKPOINT.test(question)) return { text: "", origins: [] };

  const lower = question.toLowerCase();
  let list = CHANNELS.filter((channel) => GENERAL.includes(channel.handle));

  if (lower.includes("icebreaker")) {
    list = CHANNELS.filter((channel) => channel.handle === "icebreakercatty");
  } else if (lower.includes("campaign")) {
    list = CHANNELS.filter((channel) => channel.handle === "D2Campaigns");
  } else if (lower.includes("chest")) {
    list = CHANNELS.filter((channel) => channel.handle === "d2chests");
  }

  const lines = list.map((channel) => `${channel.handle}: ${channel.focus} — ${channel.url}`);

  return {
    text: `Checkpoint handoff: checkpoints are hosted by other players, not stored in game data. A checkpoint is a saved encounter state you keep for that session. Two ways to get one: d2checkpoint.com lists current hosts, and these Twitch channels run join queues that invite you into the instance:\n${lines.join("\n")}`,
    origins: [
      {
        title: "d2checkpoint",
        sourceName: "Community checkpoint host list",
        url: "https://d2checkpoint.com",
      },
      ...list.slice(0, 3).map((channel) => ({
        title: channel.handle,
        sourceName: "Community checkpoint channel",
        url: channel.url,
      })),
    ],
  };
}
