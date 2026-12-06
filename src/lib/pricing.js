export function resolveTieredTotalBasePrice(unitBasePrice, requestedQuantity, tiers = []) {
  const unitPrice = Number(unitBasePrice || 0)
  const quantity = Math.max(0, Math.floor(Number(requestedQuantity || 0)))
  const normalizedTiers = (Array.isArray(tiers) ? tiers : [])
    .map((tier) => ({
      quantity: Math.max(0, Math.floor(Number(tier.quantity || 0))),
      price: Number(tier.price || 0),
    }))
    .filter((tier) => tier.quantity > 0)
    .sort((a, b) => b.quantity - a.quantity)

  let remaining = quantity
  let total = 0

  for (const tier of normalizedTiers) {
    if (tier.quantity > remaining) continue
    const packCount = Math.floor(remaining / tier.quantity)
    total += packCount * tier.price
    remaining -= packCount * tier.quantity
  }

  return Number((total + remaining * unitPrice).toFixed(2))
}
