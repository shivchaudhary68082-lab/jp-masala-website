export function normalizeTenDigitPhone(input: string): string {
  return input.replace(/\D/g, '');
}

export function isValidTenDigitPhone(input: string): boolean {
  return /^\d{10}$/.test(normalizeTenDigitPhone(input));
}

/**
 * Opens a pre-filled WhatsApp URL in a new tab using a temporary anchor element.
 * Always pair with a visible fallback link in case browser popup rules block it.
 */
export function openWhatsAppUrl(url: string): void {
  if (typeof document === 'undefined') {
    return;
  }

  const link = document.createElement('a');
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
