export interface Assets {
  cash: number;
  savings: number;
  gold: number;
  stock: number;
  receivables: number;
}

export interface ZakatResult {
  totalAssets: number;
  nisab: number;
  isMuzakki: boolean;
  zakat: number;
}

/**
 * Calculates the total sum of various liquid assets.
 * @param assets Object containing asset values.
 * @returns The sum of all assets.
 */
export function calculateTotalAssets(assets: Partial<Assets>): number {
  const cash = Number(assets.cash) || 0;
  const savings = Number(assets.savings) || 0;
  const gold = Number(assets.gold) || 0;
  const stock = Number(assets.stock) || 0;
  const receivables = Number(assets.receivables) || 0;

  const total = cash + savings + gold + stock + receivables;
  return Number.isNaN(total) ? 0 : total;
}

/**
 * Checks if total assets reach the minimum threshold (Nisab).
 * Nisab is equivalent to 85 grams of gold.
 * @param totalAssets Total sum of assets.
 * @param goldPrice Current price of 1 gram of gold.
 * @returns True if assets meet or exceed Nisab.
 */
export function checkNisab(totalAssets: number, goldPrice: number): boolean {
  const nisab = goldPrice * 85;
  return totalAssets >= nisab;
}

/**
 * Calculates Zakat Maal.
 * @param assets Object containing asset values.
 * @param goldPrice Current price of 1 gram of gold.
 * @returns Result object containing total assets, nisab, isMuzakki, and zakat.
 */
export function calculateZakat(assets: Partial<Assets>, goldPrice: number): ZakatResult {
  const totalAssets = calculateTotalAssets(assets);
  const nisab = goldPrice * 85;
  const isMuzakki = checkNisab(totalAssets, goldPrice);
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
 * @param value Number to format.
 * @returns Formatted string.
 */
export function formatIDR(value: number): string {
  if (typeof value !== 'number' || Number.isNaN(value)) {
    return 'Rp 0';
  }
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(value);
}
