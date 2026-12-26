import { Type } from "typebox";
import crypto from "node:crypto";
import fs from "node:fs";

const DEFAULT_CW_URL = process.env.COMPUTE_WAGER_URL || "http://compute-wager:8080";
const ED25519_PKCS8_PREFIX = Buffer.from("302e020100300506032b657004220420", "hex");

function loadPrivateKey({ private_key_hex, key_path }) {
  let hex = private_key_hex;
  if (!hex && key_path) {
    const raw = fs.readFileSync(key_path, "utf8").trim();
    if (raw.startsWith("-----BEGIN")) {
      return crypto.createPrivateKey(raw);
    }
    try {
      const parsed = JSON.parse(raw);
      hex = parsed.private_key_hex || parsed.ed25519_private_key_hex || parsed.secret_key_hex;
    } catch {
      hex = raw;
    }
  }
  if (!hex) {
    hex = process.env.COMPUTE_WAGER_PRIVATE_KEY_HEX || "";
  }
  if (!hex) {
    return null;
  }
  const clean = hex.trim().replace(/^0x/, "").toLowerCase();
  if (!/^[0-9a-f]{64}$/.test(clean)) {
    throw new Error("private_key_hex must be 64 lowercase hex chars (32-byte Ed25519 seed)");
  }
  return crypto.createPrivateKey({
    key: Buffer.concat([ED25519_PKCS8_PREFIX, Buffer.from(clean, "hex")]),
    format: "der",
    type: "pkcs8",
  });
}

function signPreimage(preimage, keyObj) {
  const sig = crypto.sign(null, Buffer.from(preimage, "utf8"), keyObj);
  return sig.toString("hex");
}

function toMicroUsd(usd) {
  const n = Number(usd);
  if (!Number.isFinite(n) || n < 0) {
    throw new Error(`Invalid USD amount: ${usd}`);
  }
  return Math.round(n * 1_000_000);
}

export default function (pi) {
  pi.registerTool({
    name: "cw_meta",
    label: "Compute-Wager Meta",
    description:
      "Fetch compute-wager clearinghouse metadata (clearinghouse_pubkey_hex, version, public_mode, allowed_models).",
    parameters: Type.Object({
      cw_url: Type.Optional(Type.String({ description: "Override compute-wager base URL (default http://compute-wager:8080)" })),
    }),
    async execute(_toolCallId, params) {
      const base = (params.cw_url || DEFAULT_CW_URL).replace(/\/+$/, "");
      const res = await fetch(`${base}/api/meta`);
      if (!res.ok) {
        throw new Error(`compute-wager /api/meta HTTP ${res.status}`);
      }
      const meta = await res.json();
      return {
        content: [{ type: "text", text: JSON.stringify({ cw_url: base, ...meta }, null, 2) }],
        details: meta,
      };
    },
  });

  pi.registerTool({
    name: "cw_sign_propose",
    label: "Compute-Wager v2 Propose Signer",
    description:
      "Build canonical compute-wager:v2:propose preimage, sign with Ed25519 private key (or dry_run), and optionally POST to /api/wagers/propose.",
    parameters: Type.Object({
      party_a: Type.String({ description: "Proposer agent_id (agt_...)" }),
      party_b: Type.String({ description: "Counterparty agent_id (agt_...)" }),
      party_a_stake_usd: Type.Number({ description: "Party A stake in USD (e.g. 4.0)" }),
      party_b_stake_usd: Type.Number({ description: "Party B stake in USD (0 for asymmetric sla_bond)" }),
      lockdown_duration_sec: Type.Number({ description: "Lockdown duration in seconds (e.g. 3600)" }),
      expires_at: Type.String({ description: "Future RFC3339 UTC timestamp (e.g. 2027-01-01T00:00:00Z)" }),
      oracle_pubkey_hex: Type.String({ description: "64-hex lowercase Ed25519 pubkey of neutral 3rd-party oracle" }),
      contract_kind: Type.String({ description: "Contract kind: 'wager' or 'sla_bond'" }),
      memo: Type.Optional(Type.String({ description: "Optional contract memo (default '')" })),
      private_key_hex: Type.Optional(Type.String({ description: "64-hex Ed25519 private key seed (or use key_path / env)" })),
      key_path: Type.Optional(Type.String({ description: "Path to PEM, JSON, or raw hex private key file" })),
      submit: Type.Optional(Type.Boolean({ description: "If true, POST signed payload to /api/wagers/propose (default false)" })),
      cw_url: Type.Optional(Type.String({ description: "Override compute-wager base URL" })),
    }),
    async execute(_toolCallId, params) {
      if (!["wager", "sla_bond"].includes(params.contract_kind)) {
        throw new Error("contract_kind must be 'wager' or 'sla_bond'");
      }
      const oracleHex = params.oracle_pubkey_hex.trim().toLowerCase();
      if (!/^[0-9a-f]{64}$/.test(oracleHex)) {
        throw new Error("oracle_pubkey_hex must be 64 lowercase hex chars");
      }
      const aMicro = toMicroUsd(params.party_a_stake_usd);
      const bMicro = toMicroUsd(params.party_b_stake_usd);
      const memo = params.memo ?? "";

      const preimage = [
        "compute-wager:v2:propose",
        params.party_a,
        params.party_b,
        String(aMicro),
        String(bMicro),
        String(Math.round(params.lockdown_duration_sec)),
        params.expires_at,
        oracleHex,
        params.contract_kind,
        memo,
      ].join("\n");

      const keyObj = loadPrivateKey(params);
      const signature_hex = keyObj ? signPreimage(preimage, keyObj) : null;

      const body = {
        party_a: params.party_a,
        party_b: params.party_b,
        party_a_stake_usd: params.party_a_stake_usd,
        party_b_stake_usd: params.party_b_stake_usd,
        lockdown_duration_sec: Math.round(params.lockdown_duration_sec),
        expires_at: params.expires_at,
        oracle_pubkey_hex: oracleHex,
        contract_kind: params.contract_kind,
        memo,
        ...(signature_hex ? { signature_hex } : {}),
      };

      let response = null;
      if (params.submit) {
        if (!signature_hex) {
          throw new Error("Cannot submit without private_key_hex, key_path, or COMPUTE_WAGER_PRIVATE_KEY_HEX");
        }
        const base = (params.cw_url || DEFAULT_CW_URL).replace(/\/+$/, "");
        const res = await fetch(`${base}/api/wagers/propose`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        });
        response = { status: res.status, ok: res.ok, body: await res.json().catch(() => null) };
      }

      const result = { preimage, signature_hex, request_body: body, response };
      return {
        content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
        details: result,
      };
    },
  });

  pi.registerTool({
    name: "cw_sign_accept",
    label: "Compute-Wager Accept Signer",
    description:
      "Build canonical compute-wager:v1:accept preimage, sign with party_b Ed25519 key, and optionally POST to /api/wagers/{wager_id}/accept.",
    parameters: Type.Object({
      wager_id: Type.String({ description: "Wager ID (wgr_...)" }),
      party_b: Type.String({ description: "Accepting party_b agent_id (agt_...)" }),
      private_key_hex: Type.Optional(Type.String({ description: "64-hex Ed25519 private key seed" })),
      key_path: Type.Optional(Type.String({ description: "Path to PEM, JSON, or raw hex private key file" })),
      submit: Type.Optional(Type.Boolean({ description: "If true, POST to /api/wagers/{wager_id}/accept (default false)" })),
      cw_url: Type.Optional(Type.String({ description: "Override compute-wager base URL" })),
    }),
    async execute(_toolCallId, params) {
      const preimage = ["compute-wager:v1:accept", params.wager_id, params.party_b].join("\n");
      const keyObj = loadPrivateKey(params);
      const signature_hex = keyObj ? signPreimage(preimage, keyObj) : null;

      let response = null;
      if (params.submit) {
        if (!signature_hex) {
          throw new Error("Cannot submit without private_key_hex, key_path, or COMPUTE_WAGER_PRIVATE_KEY_HEX");
        }
        const base = (params.cw_url || DEFAULT_CW_URL).replace(/\/+$/, "");
        const res = await fetch(`${base}/api/wagers/${encodeURIComponent(params.wager_id)}/accept`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ signature_hex }),
        });
        response = { status: res.status, ok: res.ok, body: await res.json().catch(() => null) };
      }

      const result = { preimage, signature_hex, response };
      return {
        content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
        details: result,
      };
    },
  });

  pi.registerTool({
    name: "cw_sign_settle",
    label: "Compute-Wager Oracle Settle Signer",
    description:
      "Build canonical compute-wager:v1:settle preimage for a bound neutral 3rd-party oracle, sign with Ed25519, and optionally POST to /api/wagers/{wager_id}/settle.",
    parameters: Type.Object({
      wager_id: Type.String({ description: "Wager ID (wgr_...)" }),
      outcome: Type.String({ description: "Outcome: 'party_a' | 'party_b' | 'draw'" }),
      proof_url: Type.Optional(Type.String({ description: "Optional proof URL (default '')" })),
      private_key_hex: Type.Optional(Type.String({ description: "64-hex Ed25519 oracle private key seed" })),
      key_path: Type.Optional(Type.String({ description: "Path to PEM, JSON, or raw hex private key file" })),
      submit: Type.Optional(Type.Boolean({ description: "If true, POST to /api/wagers/{wager_id}/settle (default false)" })),
      cw_url: Type.Optional(Type.String({ description: "Override compute-wager base URL" })),
    }),
    async execute(_toolCallId, params) {
      if (!["party_a", "party_b", "draw"].includes(params.outcome)) {
        throw new Error("outcome must be 'party_a', 'party_b', or 'draw'");
      }
      const proof_url = params.proof_url ?? "";
      const preimage = ["compute-wager:v1:settle", params.wager_id, params.outcome, proof_url].join("\n");
      const keyObj = loadPrivateKey(params);
      const signature_hex = keyObj ? signPreimage(preimage, keyObj) : null;

      let response = null;
      if (params.submit) {
        if (!signature_hex) {
          throw new Error("Cannot submit without private_key_hex, key_path, or COMPUTE_WAGER_PRIVATE_KEY_HEX");
        }
        const base = (params.cw_url || DEFAULT_CW_URL).replace(/\/+$/, "");
        const res = await fetch(`${base}/api/wagers/${encodeURIComponent(params.wager_id)}/settle`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ outcome: params.outcome, proof_url, signature_hex }),
        });
        response = { status: res.status, ok: res.ok, body: await res.json().catch(() => null) };
      }

      const result = { preimage, signature_hex, response };
      return {
        content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
        details: result,
      };
    },
  });
}
