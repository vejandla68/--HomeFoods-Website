import { storeConfig } from '../data/storeConfig';
import { formatINR } from './format';

/**
 * Build a safe WhatsApp click-to-chat URL with pre-filled encoded text.
 */
export function buildWhatsAppUrl(message) {
  const digits = String(storeConfig.whatsappNumber || '').replace(/[^\d]/g, '');
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${digits}?text=${encoded}`;
}

/**
 * Build a general enquiry message for floating button / contact / hero links.
 */
export function buildGeneralEnquiryMessage(topic = 'general') {
  if (topic === 'delivery') {
    return `Hello ${storeConfig.brandName}! I would like to check delivery availability and dispatch timelines for my area.`;
  }
  if (topic === 'bulk') {
    return `Hello ${storeConfig.brandName}! I would like to enquire about custom festival hampers or bulk orders.`;
  }
  return `Hello ${storeConfig.brandName}! I would like to enquire about your homemade Telugu snacks, sweets, pickles, and podis.`;
}

/**
 * Build a formatted, transparent WhatsApp order-enquiry message from cart items.
 * Explicitly states that this is an enquiry awaiting confirmation.
 */
export function buildOrderEnquiryMessage({ items, subtotal, customer = {} }) {
  const lines = [];
  lines.push(`Namaskaram ${storeConfig.brandName}!`);
  lines.push('I would like to send an order enquiry for the following items:');
  lines.push('');

  items.forEach((item, index) => {
    const lineTotal = item.samplePrice * item.quantity;
    lines.push(
      `${index + 1}. ${item.name}`
    );
    lines.push(
      `   • Variant: ${item.variant} | Pack: ${item.packLabel} | Qty: ${item.quantity}`
    );
    lines.push(
      `   • Est. Sample Line Total: ${formatINR(lineTotal)} (${formatINR(item.samplePrice)} each)`
    );
  });

  lines.push('');
  lines.push(
    `Estimated Sample Subtotal: ${formatINR(subtotal)}${storeConfig.isSamplePricing ? ' (Sample prices — awaiting final quote)' : ''}`
  );

  const trimmedName = (customer.name || '').trim();
  const trimmedArea = (customer.area || '').trim();
  const trimmedPhone = (customer.phone || '').trim();
  const trimmedNotes = (customer.notes || '').trim();

  if (trimmedName || trimmedArea || trimmedPhone || trimmedNotes) {
    lines.push('');
    lines.push('Customer Details:');
    if (trimmedName) lines.push(`• Name: ${trimmedName}`);
    if (trimmedArea) lines.push(`• Delivery Area / PIN: ${trimmedArea}`);
    if (trimmedPhone) lines.push(`• Contact Phone: ${trimmedPhone}`);
    if (trimmedNotes) lines.push(`• Notes: ${trimmedNotes}`);
  }

  lines.push('');
  lines.push(
    'Note: Please confirm current batch availability, final prices, packaging, delivery charges, and payment details. I understand this enquiry is not a confirmed order until we confirm together on WhatsApp.'
  );

  return lines.join('\n');
}
