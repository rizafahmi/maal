/**
 * Calculates the total sum of various liquid assets.
 * @param {Object} assets Object containing asset values.
 * @returns {number} The sum of all assets.
 */
export function calculateTotalAssets(assets) {
  const defaults = {
    cash: 0,
    savings: 0,
    gold: 0,
    stock: 0,
    receivables: 0,
  };
  const safeAssets = { ...defaults, ...assets };

  return Object.values(safeAssets).reduce((sum, value) => {
    const num = Number(value);
    return sum + (isNaN(num) ? 0 : num);
  }, 0);
}

/**
 * Checks if total assets reach the minimum threshold (Nisab).
 * Nisab is equivalent to 85 grams of gold.
 * @param {number} totalAssets Total sum of assets.
 * @param {number} goldPrice Current price of 1 gram of gold.
 * @returns {boolean} True if assets meet or exceed Nisab.
 */
export function checkNisab(totalAssets, goldPrice) {
  const nisab = goldPrice * 85;
  return totalAssets >= nisab;
}

/**
 * Calculates Zakat Maal.
 * @param {Object} assets Object containing asset values.
 * @param {number} goldPrice Current price of 1 gram of gold.
 * @returns {{ totalAssets: number, nisab: number, isMuzakki: boolean, zakat: number }} Result object containing total assets, nisab, isMuzakki, and zakat.
 */
export function calculateZakat(assets, goldPrice) {
  const totalAssets = calculateTotalAssets(assets);
  const nisab = goldPrice * 85;
  const isMuzakki = totalAssets >= nisab;
  const zakat = isMuzakki ? totalAssets * 0.025 : 0;

  return {
    totalAssets,
    nisab,
    isMuzakki,
    zakat,
  };
}

/**
 * Formats a number to Indonesian Rupiah (IDR).
 * @param {number} value Number to format.
 * @returns {string} Formatted string.
 */
export function formatIDR(value) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(value);
}
