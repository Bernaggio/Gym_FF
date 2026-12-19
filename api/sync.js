// Synchronizace postupu: GET vrátí uložený stav, PUT ho uloží. Data jsou v Upstash Redis.
// Chráněno klíčem SYNC_KEY (Vercel > Settings > Environment Variables), posílá se v hlavičce x-sync-key.
const crypto = require("crypto");
const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const TOK = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const KEY = "cesta85:progress";
const same = (a, b) => {
  const x = crypto.createHash("sha256").update(String(a)).digest();
  const y = crypto.createHash("sha256").update(String(b)).digest();
  return crypto.timingSafeEqual(x, y);
};
async function redis(cmd) {
  const r = await fetch(URL_, {
    method: "POST",
    headers: { Authorization: "Bearer " + TOK, "Content-Type": "application/json" },
    body: JSON.stringify(cmd),
  });
  if (!r.ok) throw new Error("redis " + r.status);
  return (await r.json()).result;
}
module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  const need = process.env.SYNC_KEY;
  if (!need || !URL_ || !TOK) return res.status(500).json({ error: "not-configured" });
  if (!same(req.headers["x-sync-key"] || "", need)) return res.status(401).json({ error: "bad-key" });
  try {
    if (req.method === "GET") {
      const v = await redis(["GET", KEY]);
      return res.status(200).json({ state: v ? JSON.parse(v) : null });
    }
    if (req.method === "PUT" || req.method === "POST") {
      const b = typeof req.body === "string" ? JSON.parse(req.body) : req.body;
      if (!b || typeof b.state !== "object" || b.state === null) return res.status(400).json({ error: "bad-body" });
      const str = JSON.stringify(b.state);
      if (str.length > 300000) return res.status(413).json({ error: "too-big" });
      await redis(["SET", KEY, str]);
      return res.status(200).json({ ok: true });
    }
    return res.status(405).json({ error: "method" });
  } catch (e) {
    return res.status(500).json({ error: "server" });
  }
};
