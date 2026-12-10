import type { Address } from '@/domain/contact';

export function formatStreet(address: Address): string {
  const complement = address.complement ? ` - ${address.complement}` : '';
  return `${address.street}, ${address.number}${complement} - ${address.district}`;
}

export function formatAddress(address: Address): string {
  return `${formatStreet(address)}, ${address.city} - ${address.state}, ${address.zipCode}`;
}
