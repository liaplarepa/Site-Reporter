// Redpath brand marks, as used on redpath.com.au.
//
// icons/redpath-icon.svg     - the grape/leaf icon mark (site footer, favicon)
// icons/redpath-wordmark.svg - the horizontal REDPATH wordmark (site header)
//
// The style guide says not to redraw or recolour either, so both are used as
// supplied. On the red top bar the icon sits on a cream tile rather than being
// recoloured.

/**
 * Icon mark.
 * @param {'colour'|'mono'} variant `mono` places the mark on a cream tile for
 *   dark or red grounds.
 * @param {string} cls extra classes
 */
export function symbolSvg(variant = 'colour', cls = '') {
  const img = `<img class="brandmark__img" src="icons/redpath-icon.svg" alt="Redpath" width="427" height="526">`;
  return variant === 'mono'
    ? `<span class="brandmark brandmark--tile ${cls}">${img}</span>`
    : `<span class="brandmark ${cls}">${img}</span>`;
}

/** The horizontal wordmark, for light backgrounds with room for it. */
export function lockupImg(cls = '') {
  return `<img class="brandlockup ${cls}" src="icons/redpath-wordmark.svg"
    alt="Redpath" width="1681" height="245">`;
}
