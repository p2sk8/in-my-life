/** Claude and Google Antigravity. */
const KNOWN_HOSTS = ['claude.ai', 'claude.com', 'antigravity.google']

/**
 * Where an agent sends the user back to. Its name can be made up, but this is
 * where the access goes, so it is what the user should judge by.
 */
export function describeReturnAddress(address: string): {
  label: string
  isKnown: boolean
} {
  if (!URL.canParse(address)) return { label: address, isKnown: false }
  const { protocol, hostname, host } = new URL(address)
  if (['localhost', '127.0.0.1', '[::1]'].includes(hostname)) {
    return { label: 'An app on this computer', isKnown: true }
  }
  if (protocol !== 'https:') return { label: address, isKnown: false }
  return {
    label: host,
    isKnown: KNOWN_HOSTS.includes(host),
  }
}
