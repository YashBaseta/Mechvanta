/**
 * MECHVANTA Contact & Integration Configuration
 *
 * Replace the placeholder values below with verified official MECHVANTA
 * business contact details before deploying to production.
 */
export const contactConfig = {
  brandName: 'MECHVANTA',
  tagline: 'Engineering Beyond OEM',
  location: 'Ahmedabad, India',

  // Replace with official enquiry email (e.g. 'contact@mechvanta.com')
  enquiryEmail: 'YOUR-EMAIL@example.com',

  // Replace with digits only including country code (e.g. '9198XXXXXXXX') to enable direct WhatsApp links
  whatsappNumber: '',

  // Optional human-readable phone display string when verified
  phoneDisplay: '',

  // Optional backend/webhook endpoint if an API server is later connected
  enquiryApiEndpoint: '',
};

export function isEmailConfigured() {
  return (
    Boolean(contactConfig.enquiryEmail) &&
    contactConfig.enquiryEmail !== 'YOUR-EMAIL@example.com' &&
    contactConfig.enquiryEmail.includes('@')
  );
}

export function isWhatsAppConfigured() {
  const digits = String(contactConfig.whatsappNumber || '').replace(/\D/g, '');
  return digits.length >= 10;
}

export function getWhatsAppUrl(prefillText = '') {
  const digits = String(contactConfig.whatsappNumber || '').replace(/\D/g, '');
  if (digits.length < 10) return '';
  const query = prefillText ? `?text=${encodeURIComponent(prefillText)}` : '';
  return `https://wa.me/${digits}${query}`;
}
