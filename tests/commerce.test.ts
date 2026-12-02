import test from "node:test";
import assert from "node:assert/strict";
import {
  canPurchase,
  offerContents,
  offers,
  quantities,
  type ProductId,
} from "../src/commerce.ts";

test("as nove ofertas aguardam preço e checkout, sem liberar compra", () => {
  const ids: ProductId[] = ["vital-rise", "night-glow", "kit"];
  assert.equal(
    ids.flatMap((id) => quantities.map((q) => offers[id][q])).length,
    9,
  );
  for (const id of ids)
    for (const quantity of quantities) {
      assert.equal(offers[id][quantity].priceInCents, null);
      assert.equal(offers[id][quantity].checkoutUrl, null);
      assert.equal(canPurchase(offers[id][quantity]), false);
    }
});

test("avulsos e kits mantêm quantidades e doses por fórmula", () => {
  for (const q of quantities) {
    assert.equal(offerContents("vital-rise", q).jars, q);
    assert.equal(offerContents("night-glow", q).jars, q);
    assert.equal(offerContents("kit", q).jars, q * 2);
    assert.equal(offerContents("kit", q).dosesPerProduct, q * 30);
    assert.equal(
      offerContents("kit", q).description,
      `${q} Vital Rise + ${q} Night Glow`,
    );
  }
});

test("compras só são liberadas com valor válido em centavos e destino HTTPS", () => {
  assert.equal(
    canPurchase({
      priceInCents: 19990,
      checkoutUrl: "https://checkout.example.com/kit-1",
    }),
    true,
  );
  for (const price of [
    null,
    0,
    -1,
    199.9,
    NaN,
    Infinity,
    Number.MAX_SAFE_INTEGER + 1,
  ]) {
    assert.equal(
      canPurchase({
        priceInCents: price,
        checkoutUrl: "https://checkout.example.com/kit-1",
      }),
      false,
    );
  }
  for (const url of [
    null,
    "",
    "#",
    "/checkout",
    "http://checkout.example.com",
    "javascript:alert(1)",
    "https://user:password@example.com",
  ]) {
    assert.equal(canPurchase({ priceInCents: 19990, checkoutUrl: url }), false);
  }
});
