// Built-in default survey.
//
// V2 ships the Redpath greenhouse build survey with no sections of its own:
// the mandatory safety section (safety.js) is prepended to every survey by
// state.js, and is the only section shown for now. Add build sections here
// as questions with a `section` id; bump SEED_VERSION when you do.

export const DEFAULT_SURVEY_ID = 'service_survey';
export const DEFAULT_SURVEY_NAME = 'Greenhouse Build Checklist';
export const DEFAULT_SURVEY_DESCRIPTION = 'Redpath greenhouse construction site checklist';

/** Bump whenever buildDefaultQuestions() changes so existing installs re-seed. */
export const SEED_VERSION = 6;

export function buildDefaultQuestions() {
  return [];
}
