import { test } from "node:test";
import assert from "node:assert/strict";
import { rp, animals, bag, due, costs, invoice, orders } from "../src/lib/data";
import { catalog, products, routes } from "../src/lib/products";
import { schema } from "../src/lib/validation";
import { GET } from "../src/app/api/health/route";
import { POST } from "../src/app/api/contact/route";
test("currency", () => assert.equal(rp(3840000000), "Rp 3.840.000.000"));
test("purchase plus added costs", () =>
  assert.equal(animals[0].total, 23000000));
test("gross profit", () => assert.equal(animals[0].profit, 4500000));
test("gross margin", () => assert.equal(animals[0].margin.toFixed(2), "16.36"));
test("invoice", () => assert.equal(bag.total, 1450000));
test("down payment", () => assert.equal(bag.paid, 500000));
test("outstanding and settlement", () => {
  assert.equal(bag.balance, 950000);
  assert.equal(invoice(1200000, 200000, 50000, 500000, 950000).balance, 0);
  assert.equal(due, 8250000);
  assert.equal(orders.filter((o) => o.state === 4).length, 3);
});
test("zero and excess payments", () => {
  assert.deepEqual(invoice(0, 0, 0, 0), { total: 0, balance: 0, paid: 0 });
  assert.equal(invoice(50, 0, 0, 60).balance, 0);
  assert.equal(costs(0, 0, 0).margin, 0);
});
test("visibility for both locales", () => {
  assert.equal(catalog("id").length, 4);
  assert.ok(products("en").every((p) => p.id !== 3));
  assert.deepEqual(routes("en"), routes("id"));
  assert.equal(routes("id").length, 10);
});
test("readiness", () => {
  const [iq, pos, ai] = products("en");
  assert.equal(iq.status, "available");
  assert.equal(iq.integrationStatus, "unverified");
  assert.equal(pos.availableFeatures.length, 0);
  assert.equal(ai.status, "development");
});
const valid = {
  name: "Ari Test",
  company: "",
  product: "istanaqurban",
  inquiry: "early",
  email: "test@example.org",
  message: "Please send details.",
  consent: true,
  website: "",
};
test("validation and header injection", () => {
  const s = schema("id");
  assert.ok(s.safeParse(valid).success);
  for (const field of [
    { consent: false },
    { email: "a@b.co\r\ncc:me@example.org" },
    { product: "fala-finance" },
    { inquiry: "toString" },
    { website: "bot" },
    { message: "x" },
    { name: "a\rb" },
  ])
    assert.ok(!s.safeParse({ ...valid, ...field }).success);
});
test("health", async () =>
  assert.deepEqual(await GET().json(), { status: "ok" }));
test("contact handler without external delivery", async () => {
  process.env.DISABLE_SMTP = "true";
  const send = (data: unknown) =>
    POST(
      new Request("http://localhost/api/contact", {
        method: "POST",
        body: JSON.stringify(data),
        headers: { "Content-Type": "application/json" },
      }),
    );
  assert.equal((await send(valid)).status, 503);
  assert.equal((await send({ ...valid, website: "bot" })).status, 400);
  assert.equal((await send("a".repeat(17000))).status, 413);
  for (let i = 0; i < 17; i++) await send({});
  assert.equal((await send(valid)).status, 429);
});
test("development adapter previews plain text without delivery", async () => {
  const { adapter } = await import("../src/lib/email");
  const old = process.env.NODE_ENV;
  try {
    Object.assign(process.env, { NODE_ENV: "development" });
    const mail = adapter();
    assert.equal(mail?.mode, "preview");
    const result = await mail?.send(valid);
    assert.ok(
      result && "preview" in result && result.preview.includes(valid.message),
    );
  } finally {
    if (old === undefined) Reflect.deleteProperty(process.env, "NODE_ENV");
    else Object.assign(process.env, { NODE_ENV: old });
  }
});
test("unprefixed URLs default to English", async () => {
  const { default: config } = await import("../next.config");
  const rules = await config.redirects!();
  assert.equal(rules.find((r) => r.source === "/")?.destination, "/en");
  assert.equal(
    rules.find((r) => r.source === "/products/:path*")?.destination,
    "/en/products/:path*",
  );
});
