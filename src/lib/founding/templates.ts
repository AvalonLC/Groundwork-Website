// Founding Customer communication templates (owner direction, 2026-12-15).
//
// Rules every template follows, enforced by tests/unit/founding.test.ts:
// no promise of acceptance, pricing, dates, unavailable features or custom
// development; no dollar amounts; no urgency; plain text; a reply path to a
// person. Only `confirmation` and `internal_notification` are sent by the
// website. The others are written for Tyler to send from the Groundwork CRM,
// by hand, after reviewing the representative journey. Nothing here is sent
// automatically to a customer while FOUNDING_COMMS_MODE is "test" (default).

export interface TemplateVars {
  firstName: string
  company?: string
  reference?: string
  bookingUrl?: string
  demoDate?: string // a date a person has already agreed with the applicant
}

export interface RenderedEmail {
  subject: string
  text: string
}

export const BOOKING_URL =
  'https://calendar.google.com/calendar/appointments/schedules/AcZssZ2BHZHcbMMK9uUr9qGIfT91WUwxpqPyoJXl7UNarQLLXMdErluB9PVAq_oj_VPAhKus1DK7Keoo'

const SIGN_OFF = ['', 'Tyler', 'Groundwork', 'contact@groundwork-crm.com'].join('\n')

export const TEMPLATES = {
  confirmation: (v: TemplateVars): RenderedEmail => ({
    subject: 'We received your Groundwork founding customer application',
    text: [
      `Hi ${v.firstName},`,
      '',
      `Thanks for applying to be one of Groundwork's founding customers. We've received your application${v.reference ? ` (reference ${v.reference})` : ''}.`,
      '',
      'What happens next: we read every application ourselves. If Groundwork looks like a fit for how your company works, we will reach out to set up a walkthrough. If it doesn’t look like a fit yet, we’ll tell you that too.',
      '',
      `If you'd like to pick a time for a walkthrough now, you can book one here: ${v.bookingUrl ?? BOOKING_URL}`,
      '',
      'Applying doesn’t commit you to anything, and it doesn’t guarantee a place. Reply to this email if you have questions.',
      SIGN_OFF,
    ].join('\n'),
  }),

  qualified_demo_booking: (v: TemplateVars): RenderedEmail => ({
    subject: 'Next step: a Groundwork walkthrough',
    text: [
      `Hi ${v.firstName},`,
      '',
      `Thanks again for applying${v.company ? ` on behalf of ${v.company}` : ''}. From what you shared, we'd like to show you Groundwork on a walkthrough call.`,
      '',
      'On the call we look at how your company runs today, show you the product on sample data, and talk through what moving over would involve.',
      '',
      `Pick a time that works for you: ${v.bookingUrl ?? BOOKING_URL}`,
      SIGN_OFF,
    ].join('\n'),
  }),

  demo_reminder: (v: TemplateVars): RenderedEmail => ({
    subject: 'Reminder: your Groundwork walkthrough',
    text: [
      `Hi ${v.firstName},`,
      '',
      `A quick reminder about your Groundwork walkthrough${v.demoDate ? ` on ${v.demoDate}` : ''}. The calendar invitation has the link to join.`,
      '',
      'If you have a list of the tools you use today or a sample of the records you want to move, have it handy. It helps us show you the parts that matter to you.',
      '',
      'Need a different time? Reply to this email.',
      SIGN_OFF,
    ].join('\n'),
  }),

  post_demo: (v: TemplateVars): RenderedEmail => ({
    subject: 'Thanks for the walkthrough',
    text: [
      `Hi ${v.firstName},`,
      '',
      'Thanks for your time on the walkthrough. I’ll follow up separately with a written summary of what we discussed, including the open questions on your side and ours.',
      '',
      'If anything else comes to mind in the meantime, reply to this email.',
      SIGN_OFF,
    ].join('\n'),
  }),

  pilot_invitation: (v: TemplateVars): RenderedEmail => ({
    subject: 'Invitation to discuss a Groundwork pilot',
    text: [
      `Hi ${v.firstName},`,
      '',
      `Based on our conversations, we'd like to discuss a pilot of Groundwork${v.company ? ` with ${v.company}` : ''}.`,
      '',
      'Before anything starts, we’ll agree the scope in writing with you: which workflows the pilot covers, what data moves over, who on your team takes part, and how we’ll both decide whether it’s working. Pricing for founding customers is agreed in that same written proposal.',
      '',
      'If you’d like to go ahead with that conversation, reply to this email and we’ll set up a time.',
      SIGN_OFF,
    ].join('\n'),
  }),

  nurture: (v: TemplateVars): RenderedEmail => ({
    subject: 'Keeping in touch about Groundwork',
    text: [
      `Hi ${v.firstName},`,
      '',
      'Thanks for your interest in Groundwork. It doesn’t look like the right time to start a pilot together, so we won’t keep emailing you about one.',
      '',
      'If things change on your side, reply to this email and we’ll pick the conversation back up. You can also see what’s available today at https://groundwork-crm.info/products.',
      SIGN_OFF,
    ].join('\n'),
  }),
} as const

export type TemplateKey = keyof typeof TEMPLATES

/**
 * Internal notification to the owner. Sent to the Groundwork inbox, never to
 * the applicant. Carries the application so nothing is lost while the CRM
 * cannot store the full submission yet (see docs/founding/crm-handoff.md).
 */
export function internalNotification(input: {
  reference: string
  delivered: boolean
  crmOpportunityId: string | null
  matched: boolean
  lines: [string, string][]
  testMode: boolean
}): RenderedEmail {
  const status = input.delivered
    ? `In the Groundwork CRM${input.matched ? ' (matched an existing client)' : ' (new client)'}${input.crmOpportunityId ? `, opportunity ${input.crmOpportunityId}` : ''}.`
    : 'HELD: not yet in the CRM. It is saved on the website and will be retried.'
  return {
    subject: `${input.testMode ? '[TEST] ' : ''}Founding application ${input.reference}`,
    text: [
      `New founding customer application ${input.reference}.`,
      `Status: ${status}`,
      '',
      'Follow-up: Tyler owns demos and customer conversations. Review the application and set the stage in the CRM.',
      '',
      ...input.lines.map(([k, v]) => `${k}: ${v}`),
    ].join('\n'),
  }
}

/** Alert for a held submission. Deliberately contains no applicant details. */
export function heldAlert(input: { reference: string; reason: string; status: number; heldCount: number }): RenderedEmail {
  return {
    subject: `Action needed: founding application ${input.reference} is held`,
    text: [
      `A founding customer application (reference ${input.reference}) could not be delivered to the Groundwork CRM.`,
      `Reason: ${input.reason}${input.status ? ` (HTTP ${input.status})` : ''}.`,
      `Applications currently held: ${input.heldCount}.`,
      '',
      'Nothing is lost. The application is saved on the website and is retried on the next delivery run.',
      'See docs/founding/RUNBOOK.md for how to fix the CRM connection and retry.',
    ].join('\n'),
  }
}
