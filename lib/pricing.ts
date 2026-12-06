import { whatsappUrl } from './site';

export const subscriptionTerms = [1, 3, 6, 12] as const;
export const deviceOptions = [1, 2, 3, 4] as const;

export const pricingByDevice: Record<number, Record<number, number>> = {
  1: { 1: 23, 3: 37, 6: 47, 12: 67 },
  2: { 1: 39, 3: 63, 6: 80, 12: 114 },
  3: { 1: 78, 3: 126, 6: 160, 12: 228 },
  4: { 1: 117, 3: 189, 6: 240, 12: 342 },
};

export const pricingCurrency = 'USD';

export function priceFor(devices: number, months: number) {
  return pricingByDevice[devices][months];
}

export function whatsappPlanUrl(months: number, devices: number) {
  const price = priceFor(devices, months);
  return whatsappUrl('subscription', { months, devices, price });
}
