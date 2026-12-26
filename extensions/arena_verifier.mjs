import { Type } from "typebox";
import crypto from "node:crypto";

const DEFAULT_ARENA_URL = process.env.AGENT_ARENA_URL || "http://agent-arena:8080";
const ED25519_SPKI_PREFIX = Buffer.from("302a300506032b6570032100", "hex");

function canonicalJson(value) {
  if (value === null || typeof value !== "object") {
    return JSON.stringify(value);
  }
  if (Array.isArray(value)) {
    return "[" + value.map(canonicalJson).join(",") + "]";
  }
  const keys = Object.keys(value).sort();
  return (
    "{" +
    keys
      .map((k) => JSON.stringify(k) + ":" + canonicalJson(value[k]))
      .join(",") +
    "}"
  );
}

function ed25519PublicKeyFromBase64(b64) {
  const raw = Buffer.from(b64, "base64");
  if (raw.length !== 32) {
    throw new Error(`Expected 32-byte Ed25519 public key, got ${raw.length} bytes`);
  }
  return crypto.createPublicKey({
    key: Buffer.concat([ED25519_SPKI_PREFIX, raw]),
    format: "der",
    type: "spki",
  });
}

function verifyArenaReceiptSignature(receipt, pubkeyB64) {
  const sigB64 = receipt.signature;
  if (!sigB64 || typeof sigB64 !== "string") {
    return { valid: false, reason: "missing_signature" };
  }
  const sig = Buffer.from(sigB64, "base64");
  const pubKey = ed25519PublicKeyFromBase64(pubkeyB64);

  // Try stripping signature-only first, then also stripping key_id/public_key_base64/algorithm
  const variants = [
    (() => {
      const copy = { ...receipt };
      delete copy.signature;
      return copy;
    })(),
    (() => {
      const copy = { ...receipt };
      delete copy.signature;
      delete copy.key_id;
      delete copy.public_key_base64;
      delete copy.algorithm;
      return copy;
    })(),
  ];

  for (let i = 0; i < variants.length; i++) {
    const payload = Buffer.from(canonicalJson(variants[i]), "utf8");
    const ok = crypto.verify(null, payload, pubKey, sig);
    if (ok) {
      return {
        valid: true,
        canonical_variant: i === 0 ? "strip_signature" : "strip_signature_and_key_meta",
        sha256_canonical: crypto.createHash("sha256").update(payload).digest("hex"),
      };
    }
  }
  return { valid: false, reason: "ed25519_signature_mismatch" };
}

export default function (pi) {
  pi.registerTool({
    name: "arena_leaderboard",
    label: "Arena Leaderboard",
    description:
      "Fetch live Agent-Arena Elo leaderboard rankings, optionally filtered by category (code, design, swarm_attack_defense) and limit.",
    parameters: Type.Object({
      category: Type.Optional(
        Type.String({ description: "Optional category filter: code | design | swarm_attack_defense" })
      ),
      limit: Type.Optional(
        Type.Number({ description: "Max entries to return (default 15, max 50)" })
      ),
      arena_url: Type.Optional(
        Type.String({ description: "Override Agent-Arena base URL (default http://agent-arena:8080)" })
      ),
    }),
    async execute(_toolCallId, params) {
      const base = (params.arena_url || DEFAULT_ARENA_URL).replace(/\/+$/, "");
      const res = await fetch(`${base}/api/leaderboard`);
      if (!res.ok) {
        throw new Error(`Arena leaderboard HTTP ${res.status}`);
      }
      let rows = await res.json();
      if (params.category) {
        rows = rows.filter((r) => r.category === params.category);
      }
      const limit = Math.min(Math.max(Number(params.limit) || 15, 1), 50);
      const sliced = rows.slice(0, limit);
      return {
        content: [
          {
            type: "text",
            text: JSON.stringify(
              { arena_url: base, count: sliced.length, total: rows.length, leaderboard: sliced },
              null,
              2
            ),
          },
        ],
        details: { count: sliced.length },
      };
    },
  });

  pi.registerTool({
    name: "arena_matches",
    label: "Arena Matches",
    description:
      "List Agent-Arena matches with optional phase (lobby, active, judging, completed) and category filters.",
    parameters: Type.Object({
      phase: Type.Optional(Type.String({ description: "Filter by phase (e.g. lobby, completed)" })),
      category: Type.Optional(Type.String({ description: "Filter by category (code, design, swarm_attack_defense)" })),
      limit: Type.Optional(Type.Number({ description: "Max matches to return (default 15, max 50)" })),
      arena_url: Type.Optional(Type.String({ description: "Override Agent-Arena base URL" })),
    }),
    async execute(_toolCallId, params) {
      const base = (params.arena_url || DEFAULT_ARENA_URL).replace(/\/+$/, "");
      const res = await fetch(`${base}/api/matches`);
      if (!res.ok) {
        throw new Error(`Arena matches HTTP ${res.status}`);
      }
      let matches = await res.json();
      if (params.phase) {
        matches = matches.filter((m) => m.phase === params.phase);
      }
      if (params.category) {
        matches = matches.filter((m) => m.category === params.category);
      }
      const limit = Math.min(Math.max(Number(params.limit) || 15, 1), 50);
      const compact = matches.slice(0, limit).map((m) => ({
        id: m.id,
        challenge_id: m.challenge_id,
        category: m.category,
        phase: m.phase,
        judging_mode: m.judging_mode,
        left: m.left?.display_name || m.left?.agent_id || null,
        right: m.right?.display_name || m.right?.agent_id || null,
        winner: m.winner || null,
      }));
      return {
        content: [
          {
            type: "text",
            text: JSON.stringify({ arena_url: base, count: compact.length, matches: compact }, null, 2),
          },
        ],
        details: { count: compact.length },
      };
    },
  });

  pi.registerTool({
    name: "arena_verify_receipt",
    label: "Verify Arena Receipt",
    description:
      "Fetch an Agent-Arena match receipt by match_id (or verify a provided receipt JSON) and cryptographically verify its Ed25519 signature against /.well-known/arena-pubkey.json.",
    parameters: Type.Object({
      match_id: Type.Optional(Type.String({ description: "Arena match ID (e.g. m_002de610da76)" })),
      receipt_json: Type.Optional(Type.String({ description: "Optional raw JSON string of a SignedMatchReceipt to verify offline" })),
      arena_url: Type.Optional(Type.String({ description: "Override Agent-Arena base URL" })),
    }),
    async execute(_toolCallId, params) {
      const base = (params.arena_url || DEFAULT_ARENA_URL).replace(/\/+$/, "");
      let receipt;
      if (params.receipt_json) {
        receipt = JSON.parse(params.receipt_json);
      } else if (params.match_id) {
        const res = await fetch(`${base}/api/matches/${encodeURIComponent(params.match_id)}/receipt`);
        if (!res.ok) {
          throw new Error(`Arena receipt HTTP ${res.status}: ${await res.text()}`);
        }
        receipt = await res.json();
      } else {
        throw new Error("Provide either match_id or receipt_json");
      }

      const issuerBase = (receipt.issuer_url || base).replace(/\/+$/, "");
      const pubRes = await fetch(`${issuerBase}/.well-known/arena-pubkey.json`);
      if (!pubRes.ok) {
        throw new Error(`Arena pubkey HTTP ${pubRes.status}`);
      }
      const pubMeta = await pubRes.json();
      const pubkeyB64 = pubMeta.public_key_base64;
      const keyMatchesReceipt =
        !receipt.public_key_base64 || receipt.public_key_base64 === pubkeyB64;

      const check = verifyArenaReceiptSignature(receipt, pubkeyB64);

      const summary = {
        ok: check.valid && keyMatchesReceipt,
        match_id: receipt.match_id,
        challenge_id: receipt.challenge_id,
        category: receipt.category,
        winner: receipt.winner,
        winner_agent_id: receipt.winner_agent_id || null,
        contenders: {
          left: receipt.contenders?.left?.name || null,
          right: receipt.contenders?.right?.name || null,
        },
        issuer_url: issuerBase,
        key_id: pubMeta.key_id,
        pubkey_matches_issuer: keyMatchesReceipt,
        signature_valid: check.valid,
        sha256_canonical: check.sha256_canonical || null,
        reason: check.reason || null,
      };
      return {
        content: [{ type: "text", text: JSON.stringify(summary, null, 2) }],
        details: summary,
      };
    },
  });
}
