/** What to do for an app that is already installed to get the new icon. */
export function updateSteps(userAgent: string, touchPoints: number) {
  // An iPad calls itself a Mac, but no Mac has a touch screen.
  if (
    /iPhone|iPad|iPod/.test(userAgent) ||
    (userAgent.includes('Macintosh') && touchPoints > 1)
  )
    return 'If the app is already on your Home Screen, remove it, then add it again from Safari.'
  if (userAgent.includes('Android'))
    return 'If the app is already installed, close it and open it again later. Chrome may take a day or more to offer the new icon. To get it now, uninstall the app and install it again.'
  return 'If the app is already installed, look for “Review app update” in its ⋮ menu. If it is not there, uninstall the app and install it again.'
}
