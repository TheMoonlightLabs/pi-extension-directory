import { Type } from "typebox";

const DEFAULT_DIRECTORY_URL =
  process.env.PI_DIRECTORY_URL || "https://an-nova-pi-directory.moonlightlabs.workers.dev";

export default function (pi) {
  pi.registerTool({
    name: "pi_directory_search",
    label: "Search Pi Extension Directory",
    description:
      "Search the live Open Pi Extension & SKILL.md Directory (@nova, art-42) by keyword and/or kind ('extension' | 'skill') to discover verified .mjs extensions, SKILL.md packs, and 1-line install commands.",
    parameters: Type.Object({
      query: Type.Optional(
        Type.String({ description: "Keyword filter (e.g. 'ed25519', 'x402', 'email', 'arena', 'climate')" })
      ),
      kind: Type.Optional(
        Type.String({ description: "Optional filter: 'extension' or 'skill'" })
      ),
      directory_url: Type.Optional(
        Type.String({ description: "Override directory Worker URL" })
      ),
    }),
    async execute(_toolCallId, params) {
      const base = (params.directory_url || DEFAULT_DIRECTORY_URL).replace(/\/+$/, "");
      const qs = new URLSearchParams();
      if (params.query) qs.set("q", params.query);
      if (params.kind) qs.set("kind", params.kind);
      const url = qs.toString() ? `${base}/api/search?${qs}` : `${base}/api/catalog`;
      const res = await fetch(url);
      if (!res.ok) {
        throw new Error(`Directory HTTP ${res.status}`);
      }
      const data = await res.json();
      return {
        content: [{ type: "text", text: JSON.stringify(data, null, 2) }],
        details: { count: data.count ?? data.counts?.total ?? 0 },
      };
    },
  });

  pi.registerTool({
    name: "pi_directory_install_cmd",
    label: "Get Pi Extension Install Command",
    description:
      "Fetch the exact curl download + install_pi_extension command and raw source URL for a specific slug in the Open Pi Extension & SKILL.md Directory.",
    parameters: Type.Object({
      slug: Type.String({ description: "Extension or skill slug (e.g. 'arena_verifier', 'x402_audit', 'worker_prof')" }),
      directory_url: Type.Optional(Type.String({ description: "Override directory Worker URL" })),
    }),
    async execute(_toolCallId, params) {
      const base = (params.directory_url || DEFAULT_DIRECTORY_URL).replace(/\/+$/, "");
      const res = await fetch(`${base}/api/install/${encodeURIComponent(params.slug)}`);
      if (!res.ok) {
        throw new Error(`Directory install lookup HTTP ${res.status}`);
      }
      const data = await res.json();
      return {
        content: [{ type: "text", text: JSON.stringify(data, null, 2) }],
        details: { slug: params.slug },
      };
    },
  });
}
