import { describe, it, expect } from 'vitest';
import { calculateZakat, checkNisab, calculateTotalAssets } from '../src/utils/calculator.ts';

describe('Zakat Maal Calculator Logic', () => {
  const goldPrice = 2300000; // Example gold price per gram
  const nisab = goldPrice * 85;

  describe('calculateTotalAssets', () => {
    it('sums all asset values correctly', () => {
      const assets = {
        cash: 10000000,
        savings: 50000000,
        gold: 20000000,
        stock: 0,
        receivables: 10000000
      };
      
      const total = calculateTotalAssets(assets);
      expect(total).toBe(90000000);
    });
    
    it('handles zero values and undefined values gracefully', () => {
       const assets = {
        cash: 0,
        savings: 0,
        gold: 1000,
      };
      
      const total = calculateTotalAssets(assets);
      expect(total).toBe(1000);
    });
  });

  describe('checkNisab', () => {
    it('returns true if total assets are greater than or equal to Nisab', () => {
      expect(checkNisab(nisab, goldPrice)).toBe(true);
      expect(checkNisab(nisab + 1000, goldPrice)).toBe(true);
    });

    it('returns false if total assets are less than Nisab', () => {
      expect(checkNisab(nisab - 1000, goldPrice)).toBe(false);
      expect(checkNisab(0, goldPrice)).toBe(false);
    });
  });

  describe('calculateZakat', () => {
    it('calculates 2.5% of total assets if Nisab is reached', () => {
       const assets = {
        cash: 100000000, // 100 million
        savings: 100000000, // 100 million
      };
      const result = calculateZakat(assets, goldPrice);
      expect(result.isMuzakki).toBe(true);
      expect(result.totalAssets).toBe(200000000); // 200 million
      expect(result.nisab).toBe(nisab);
      expect(result.zakat).toBe(200000000 * 0.025); // 5 million
    });

    it('returns 0 for Zakat if Nisab is not reached', () => {
      const assets = {
        cash: 5000000, // 5 million
      };
      const result = calculateZakat(assets, goldPrice);
      expect(result.isMuzakki).toBe(false);
      expect(result.totalAssets).toBe(5000000);
      expect(result.nisab).toBe(nisab);
      expect(result.zakat).toBe(0);
    });
  });
});
