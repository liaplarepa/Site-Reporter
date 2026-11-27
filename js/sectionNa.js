// Reason copy for declaring a section not applicable.
//
// Presets exist so the common cases are one tap on a tablet with gloves on,
// and so the same situation is worded the same way across every crew's
// report. Anything unusual still goes in as free text.

/** Applies to any section, so it stays correct if the survey gains new ones. */
const GENERIC = [
  'Not accessible on this visit',
  'Unable to complete safely',
  'Insufficient time on site',
];

/** Used when a section has no wording of its own. */
const NOT_IN_SCOPE = 'Not part of this build';

/** Section id -> reasons specific to that section. None yet. */
const BY_SECTION = {};

/** Preset reasons for a section, most specific first. */
export function reasonsFor(sectionId) {
  const specific = BY_SECTION[sectionId] ?? [NOT_IN_SCOPE];
  return [...specific, ...GENERIC.filter((r) => !specific.includes(r))];
}
