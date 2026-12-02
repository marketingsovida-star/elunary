export type ProductId = "vital-rise" | "night-glow" | "kit";
export type Quantity = 1 | 3 | 5;
export type Offer = { priceInCents: number | null; checkoutUrl: string | null };

export const quantities: Quantity[] = [1, 3, 5];

// Preencher cada oferta separadamente após a aprovação comercial.
// Valores são totais em centavos; não são o preço unitário.
export const offers: Record<ProductId, Record<Quantity, Offer>> = {
  "vital-rise": {
    1: { priceInCents: null, checkoutUrl: null },
    3: { priceInCents: null, checkoutUrl: null },
    5: { priceInCents: null, checkoutUrl: null },
  },
  "night-glow": {
    1: { priceInCents: null, checkoutUrl: null },
    3: { priceInCents: null, checkoutUrl: null },
    5: { priceInCents: null, checkoutUrl: null },
  },
  kit: {
    1: { priceInCents: null, checkoutUrl: null },
    3: { priceInCents: null, checkoutUrl: null },
    5: { priceInCents: null, checkoutUrl: null },
  },
};

export function canPurchase(offer: Offer): boolean {
  if (
    !Number.isSafeInteger(offer.priceInCents) ||
    (offer.priceInCents ?? 0) <= 0
  )
    return false;
  try {
    const url = new URL(offer.checkoutUrl ?? "");
    return url.protocol === "https:" && !url.username && !url.password;
  } catch {
    return false;
  }
}

export function offerContents(product: ProductId, quantity: Quantity) {
  return {
    jars: quantity * (product === "kit" ? 2 : 1),
    dosesPerProduct: quantity * 30,
    label: `${quantity} ${product === "kit" ? (quantity === 1 ? "kit" : "kits") : quantity === 1 ? "unidade" : "unidades"}`,
    description:
      product === "kit"
        ? `${quantity} Vital Rise + ${quantity} Night Glow`
        : `${quantity} ${quantity === 1 ? "pote" : "potes"} de ${product === "vital-rise" ? "Vital Rise" : "Night Glow"}`,
  };
}

export const formatPrice = (cents: number) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(
    cents / 100,
  );
