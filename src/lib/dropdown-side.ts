/**
 * Which edge of its button a dropdown should line up with: the left one, unless
 * that would push it off the screen.
 */
export function dropdownSide(
  button: Element,
  dropdownWidth: number,
): 'left' | 'right' {
  const { left, right } = button.getBoundingClientRect()
  const overflows = left + dropdownWidth > window.innerWidth - 8
  return overflows && right - dropdownWidth >= 0 ? 'right' : 'left'
}
