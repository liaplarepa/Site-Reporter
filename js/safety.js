// The mandatory Take 5 safety section - V2: Redpath greenhouse construction.
// Port of com.sitereporter.domain.SafetySection.
//
// This is NOT stored in the database and is NOT part of the import/export
// spreadsheet. It is prepended to every survey by state.js so it always
// appears first and must always be completed.

import { question } from './logic.js';

export const SAFETY_SECTION_ID = 'safety';

export function buildSafetySection(surveyId) {
  let so = 0;
  const base = { surveyId, section: SAFETY_SECTION_ID };

  const head = (id, title, description = null) =>
    question({ ...base, id, sortOrder: so++, isHeading: true, title, description,
      yesButton: false, noButton: false, commentsShown: false });

  const std = (id, title, description = null, photo = false, optional = false) =>
    question({ ...base, id, sortOrder: so++, title, description,
      yesButton: true, yesText: 'Done', noButton: true, noText: 'N/A',
      photoRequired: photo, commentsShown: true, isOptional: optional });

  const doneOnly = (id, title, description = null, commentsLabel = 'Note', optional = false, noteAlwaysOpen = false) =>
    question({ ...base, id, sortOrder: so++, title, description,
      yesButton: true, yesText: 'Done', noButton: false,
      commentsShown: true, commentsLabel, isOptional: optional, noteAlwaysOpen });

  const tick = (id, title, optional = true) =>
    question({ ...base, id, sortOrder: so++, title,
      yesButton: false, noButton: false, checkboxes: true,
      commentsShown: false, isOptional: optional });

  // A Step 2 hazard: ticking it opens a field for the mitigating action.
  const hazard = (id, title) =>
    question({ ...base, id, sortOrder: so++, title,
      yesButton: false, noButton: false, checkboxes: true,
      commentsShown: false, isOptional: true, mitigation: true });

  const yesNo = (id, title) =>
    question({ ...base, id, sortOrder: so++, title,
      yesButton: true, yesText: 'Yes', noButton: true, noText: 'No', commentsShown: true });

  const signOff = (id) =>
    question({ ...base, id, sortOrder: so++, title: 'Sign-Off', isSignOff: true,
      yesButton: false, noButton: false, commentsShown: false });

  const questions = [
    head('safety_h_instructions', 'Instructions',
      'This checklist MUST be completed by the Redpath crew before starting greenhouse construction work each day, and again whenever site conditions change.\n\n' +
      'Absolute Rules:\n' +
      '• No work at height without a fall control in place (EWP, scaffold, guardrail or harness).\n' +
      '• No digging until underground services are located and marked.\n' +
      '• No working under a suspended load, ever.\n' +
      '• No film, sheeting or shadecloth installation above the wind limit in the SWMS.\n' +
      '• No work inside the safe approach distance of overhead powerlines.\n' +
      '• Every crew member has authority to stop the job at any time because of safety concerns and seek immediate guidance from the Site Supervisor or Manager.'),
    doneOnly('safety_q_address', 'Site address confirmed',
      'Record the build site address in the field below before proceeding.', 'Address', false, true),

    head('safety_h_step1', 'Step 1 – Stop & survey'),
    doneOnly('safety_s1_q1', 'I understand the task I am about to perform'),
    doneOnly('safety_s1_q2', 'I have read and signed the SWMS for today’s tasks'),
    doneOnly('safety_s1_q3', 'I have reviewed site conditions', 'Ground conditions, lighting, visibility, other trades on site'),
    doneOnly('safety_s1_q4', 'Weather forecast checked', 'Wind, rain, heat and lightning for the full shift', 'Forecast'),
    doneOnly('safety_s1_q5', 'I know who the site contact / grower is', null, 'Note', true),

    head('safety_h_step2', 'Step 2 – Identify key hazards', 'Tick all hazards that apply to this site.'),
    head('safety_h_vehicle', 'Vehicles & mobile plant'),
    hazard('safety_s2_q1', 'Delivery trucks reversing or unloading'),
    hazard('safety_s2_q2', 'Telehandlers, forklifts or cranes'),
    hazard('safety_s2_q3', 'EWPs / scissor lifts'),
    hazard('safety_s2_q4', 'Farm vehicles, grower staff or public in the area'),
    head('safety_h_build_hazards', 'Greenhouse build hazards'),
    hazard('safety_s2_q5', 'Working at height (trusses, gutters, roof bars)'),
    hazard('safety_s2_q6', 'Suspended loads during lifts'),
    hazard('safety_s2_q7', 'Falling objects (bolts, tools, purlins)'),
    hazard('safety_s2_q8', 'Manual handling of steel, glazing or film rolls'),
    hazard('safety_s2_q9', 'Sharp edges (steel, glass, polycarbonate)'),
    hazard('safety_s2_q10', 'Wind loading on film, sheets, shadecloth or part-built frames'),
    hazard('safety_s2_q11', 'Unbraced or partly assembled frames'),
    hazard('safety_s2_q12', 'Post holes, excavation or concrete pours'),
    hazard('safety_s2_q13', 'Overhead powerlines'),
    hazard('safety_s2_q14', 'Underground services (power, water, irrigation, gas, comms)'),
    head('safety_h_general_hazards', 'General site hazards'),
    hazard('safety_s2_q15', 'Uneven, soft or wet ground'),
    hazard('safety_s2_q16', 'Heat, sun and UV exposure'),
    hazard('safety_s2_q17', 'Agricultural chemicals / recent spraying'),
    hazard('safety_s2_q18', 'Power tools (drills, grinders, rivet guns)'),
    hazard('safety_s2_q19', 'Noise / communication difficulty'),
    hazard('safety_s2_q20', 'Snakes, insects or livestock'),

    head('safety_h_step3', 'Step 3 – Critical controls', 'All controls MUST be in place BEFORE work commences.'),
    head('safety_h_exclusion', 'Exclusion zone'),
    std('safety_s3_q1', 'Work area barricaded (fencing, barriers, bunting, cones)', null, true),
    std('safety_s3_q2', 'Clear signage: CONSTRUCTION SITE — AUTHORISED PERSONS ONLY', null, true),
    std('safety_s3_q3', 'Drop zone under overhead work kept clear', null, true),
    std('safety_s3_q4', 'Grower staff and visitors briefed on no-go areas',
      'RULE: If you cannot keep people out of the drop zone, do not proceed.', true),
    head('safety_h_height', 'Working at height (if applicable)'),
    std('safety_s3_q5', 'EWP / scaffold inspected and pre-start completed', null, true, true),
    std('safety_s3_q6', 'Harness and lanyard checked and anchored where required', null, true, true),
    std('safety_s3_q7', 'Ladders used only for short tasks with three points of contact', null, true, true),
    head('safety_h_lifting', 'Lifting & mobile plant (if applicable)'),
    std('safety_s3_q8', 'Operators hold the correct high risk work licence', null, true, true),
    std('safety_s3_q9', 'Lift plan, slings and load weights checked', null, true, true),
    std('safety_s3_q10', 'Spotter or dogger used where required', null, true, true),
    std('safety_s3_q11', 'Plant kept clear of powerlines and excavations', null, true, true),

    head('safety_h_step4', 'Step 4 – Services & structure stability', 'RULE: Services and stability must be proven, not assumed.'),
    tick('safety_s4_q1', 'Underground services located and marked (Before You Dig Australia + on-site check)', false),
    tick('safety_s4_q2', 'Overhead powerline clearance confirmed', false),
    tick('safety_s4_q3', 'Part-built frames temporarily braced or guyed', false),
    tick('safety_s4_q4', 'Wind speed checked and within the SWMS limit for today’s tasks', false),

    head('safety_h_step5', 'Step 5 – Personal safety check'),
    tick('safety_s5_q1', 'Required PPE worn (hard hat, hi-vis, gloves, boots, eye and sun protection)', false),
    tick('safety_s5_q2', 'Tools, leads and equipment in safe condition and tagged', false),
    tick('safety_s5_q3', 'Safe access and egress available', false),
    tick('safety_s5_q4', 'Drinking water, shade and first aid kit on site', false),
    tick('safety_s5_q5', 'Emergency assembly point and nearest hospital identified', false),

    head('safety_h_step6', 'Step 6 – Final decision'),
    yesNo('safety_s6_q1', 'I am satisfied the work can be done safely'),
    yesNo('safety_s6_q2', 'I will STOP work immediately if conditions change and re-do the Take 5'),

    head('safety_h_step7', 'Step 7 – Sign-off', 'Sign and date after completing all steps.'),
    signOff('safety_s7_q1'),
  ];

  return { id: SAFETY_SECTION_ID, title: 'Safety', questions };
}
