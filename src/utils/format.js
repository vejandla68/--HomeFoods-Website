import { storeConfig } from '../data/storeConfig';

/**
 * Format numeric amount as INR currency string (e.g. ₹150)
 */
export function formatINR(amount) {
  if (typeof amount !== 'number' || Number.isNaN(amount)) {
    return `${storeConfig.currencySymbol}0`;
  }
  return `${storeConfig.currencySymbol}${amount.toLocaleString('en-IN')}`;
}

/**
 * Build a readable cart item unique key combining product, variant & pack size
 */
export function buildCartItemKey(productId, variant, packLabel) {
  return `${productId}__${variant}__${packLabel}`;
}
