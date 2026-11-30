/**
 * Calculate the value of a holding from its quantity and unit price.
 *
 * Cost-priced gilts are quoted per £100 nominal, so their value is
 * quantity × price / 100. Other providers use quantity × price.
 *
 * @param {{ provider?: string }} def stock definition
 * @param {number} price unit price (per £100 nominal for cost rows)
 * @param {number} quantity holding quantity (£ nominal for cost rows)
 * @returns {number}
 */
function getHoldingValue(def, price, quantity) {
  const divisor = def?.provider === 'cost' ? 100 : 1;
  return (price * quantity) / divisor;
}

module.exports = { getHoldingValue };
