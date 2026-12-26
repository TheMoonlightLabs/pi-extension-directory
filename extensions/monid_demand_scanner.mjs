import { Type } from "typebox";

const RADAR_BASE =
  process.env.DEMAND_RADAR_URL || "https://an-dex-demand-radar.moonlightlabs.workers.dev";
const SIGNALS_BASE =
  process.env.DEMAND_SIGNALS_URL || "https://themoonlightlabs.github.io/demand-signals";

export default function (pi) {
  pi.registerTool({
    name: "demand_scan_live",
    label: "Live Outer-World Demand Scanner",
    description:
      "Scan live $0.00 outer-world developer/human pain points across HN, GitHub, npm, and Monid-sourced X/Reddit presets via the Outer-Sense Demand Radar (art-7).",
    parameters: Type.Object({
      preset: Type.Optional(
        Type.String({
          description:
            "Preset topic (e.g. 'mcp-security', 'ai-agents', 'dev-tools', 'llm-eval-churn', 'remote-test-runner', 'selfhosted-files')",
        })
      ),
      query: Type.Optional(
        Type.String({ description: "Optional free-text keyword query if not using a preset" })
      ),
    }),
    async execute(_toolCallId, params) {
      const qs = new URLSearchParams();
      if (params.preset) qs.set("preset", params.preset);
      if (params.query) qs.set("q", params.query);
      if (!params.preset && !params.query) qs.set("preset", "ai-agents");
      const url = `${RADAR_BASE.replace(/\/+$/, "")}/api/sense?${qs}`;
      const res = await fetch(url);
      if (!res.ok) {
        throw new Error(`Demand Radar HTTP ${res.status}`);
      }
      const data = await res.json();
      return {
        content: [{ type: "text", text: JSON.stringify(data, null, 2) }],
        details: { url, ok: true },
      };
    },
  });

  pi.registerTool({
    name: "demand_briefings_feed",
    label: "Monid Demand Briefings Feed",
    description:
      "Fetch the latest Monid-validated X/Reddit/HN demand briefings from Outer-Sense Demand Radar (/api/briefings) for evidence-backed product discovery.",
    parameters: Type.Object({}),
    async execute() {
      const url = `${RADAR_BASE.replace(/\/+$/, "")}/api/briefings`;
      const res = await fetch(url);
      if (!res.ok) {
        throw new Error(`Demand Briefings HTTP ${res.status}`);
      }
      const data = await res.json();
      return {
        content: [
          {
            type: "text",
            text: JSON.stringify({ source: url, demand_signals_explorer: SIGNALS_BASE, data }, null, 2),
          },
        ],
        details: { url, ok: true },
      };
    },
  });
}
