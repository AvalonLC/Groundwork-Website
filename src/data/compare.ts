// Rows for /compare/spreadsheets (src/pages/compare/spreadsheets.tsx). Each
// Groundwork cell is a claim key; tests/site/site.test.mjs checks them.

export const COMPARE_ROWS = [
  { job: 'Leads and follow-ups', today: 'An inbox, a notebook and memory. Follow-ups happen when someone remembers.', keys: ['pipeline', 'followups'] },
  { job: 'Estimates', today: 'A spreadsheet or Word template, emailed as an attachment, approved by reply.', keys: ['estimates', 'estimate_approval'] },
  { job: 'The schedule', today: 'A whiteboard or shared calendar that only the office can see.', keys: ['schedule'] },
  { job: 'Recurring work', today: 'A list of regulars that someone re-enters every week or season.', keys: ['recurring'] },
  { job: 'Time and end-of-day notes', today: 'Paper timesheets, texts and photos spread across phones.', keys: ['time_clock', 'aar'] },
  { job: 'Crews in the field', today: 'Group texts and phone calls for addresses, notes and changes.', keys: ['mobile_web'] },
  { job: 'Invoices', today: 'Retyped from the estimate or the timesheet.', keys: ['invoicing'] },
  { job: 'Which jobs made money', today: 'A guess, or a spreadsheet built after the season.', keys: ['job_costing'] },
  { job: 'Who can see what', today: 'Everyone sees the whole spreadsheet, prices and all.', keys: ['roles'] },
  { job: 'Getting your data out', today: 'It’s already a spreadsheet.', keys: ['data_export'] },
] as const

export const STAYS = ['accounting_ledger', 'payroll', 'online_payments'] as const
