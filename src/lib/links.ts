export function isExternalLink(href: string): boolean {
  return /^https?:\/\//.test(href);
}

export function externalLinkProps(href: string) {
  return isExternalLink(href) ? { target: '_blank', rel: 'noopener noreferrer' } : {};
}
