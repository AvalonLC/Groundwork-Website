# Founding Customer funnel: communication templates

Source: `src/lib/founding/templates.ts` (rendered below with placeholders). Rules, enforced by
`tests/unit/founding.test.ts`: no promise of acceptance, prices, dates, unavailable features or custom
development; no dollar amounts; no urgency; signed by a person; only approved addresses.

Only the confirmation and the internal notification are sent by the website. Customer email
automation stays off until the owner reviews the representative journey.

## confirmation

**When:** Sent by the website right after an application. Test mode: to contact@ with a [TEST] prefix. Live mode: to the applicant.

**Subject:** We received your Groundwork founding customer application

```text
Hi {first name},

Thanks for applying to be one of Groundwork's founding customers. We've received your application (reference gwf_0123456789abcdef01234567).

What happens next: we read every application ourselves. If Groundwork looks like a fit for how your company works, we will reach out to set up a walkthrough. If it doesn’t look like a fit yet, we’ll tell you that too.

If you'd like to pick a time for a walkthrough now, you can book one here: https://calendar.google.com/calendar/appointments/schedules/AcZssZ2BHZHcbMMK9uUr9qGIfT91WUwxpqPyoJXl7UNarQLLXMdErluB9PVAq_oj_VPAhKus1DK7Keoo

Applying doesn’t commit you to anything, and it doesn’t guarantee a place. Reply to this email if you have questions.

Tyler
Groundwork
contact@groundwork-crm.com
```

## qualified_demo_booking

**When:** Tyler, by hand, when an application moves to Qualified.

**Subject:** Next step: a Groundwork walkthrough

```text
Hi {first name},

Thanks again for applying on behalf of {company}. From what you shared, we'd like to show you Groundwork on a walkthrough call.

On the call we look at how your company runs today, show you the product on sample data, and talk through what moving over would involve.

Pick a time that works for you: https://calendar.google.com/calendar/appointments/schedules/AcZssZ2BHZHcbMMK9uUr9qGIfT91WUwxpqPyoJXl7UNarQLLXMdErluB9PVAq_oj_VPAhKus1DK7Keoo

Tyler
Groundwork
contact@groundwork-crm.com
```

## demo_reminder

**When:** Tyler, by hand, the day before a booked demo (Google Calendar also sends its own reminder).

**Subject:** Reminder: your Groundwork walkthrough

```text
Hi {first name},

A quick reminder about your Groundwork walkthrough on {date agreed with the applicant}. The calendar invitation has the link to join.

If you have a list of the tools you use today or a sample of the records you want to move, have it handy. It helps us show you the parts that matter to you.

Need a different time? Reply to this email.

Tyler
Groundwork
contact@groundwork-crm.com
```

## post_demo

**When:** Tyler, by hand, after a demo (stage Demo Completed).

**Subject:** Thanks for the walkthrough

```text
Hi {first name},

Thanks for your time on the walkthrough. I’ll follow up separately with a written summary of what we discussed, including the open questions on your side and ours.

If anything else comes to mind in the meantime, reply to this email.

Tyler
Groundwork
contact@groundwork-crm.com
```

## pilot_invitation

**When:** Tyler, by hand, when proposing a pilot (stage Pilot Proposed).

**Subject:** Invitation to discuss a Groundwork pilot

```text
Hi {first name},

Based on our conversations, we'd like to discuss a pilot of Groundwork with {company}.

Before anything starts, we’ll agree the scope in writing with you: which workflows the pilot covers, what data moves over, who on your team takes part, and how we’ll both decide whether it’s working. Pricing for founding customers is agreed in that same written proposal.

If you’d like to go ahead with that conversation, reply to this email and we’ll set up a time.

Tyler
Groundwork
contact@groundwork-crm.com
```

## nurture

**When:** Tyler, by hand, when moving to Nurture.

**Subject:** Keeping in touch about Groundwork

```text
Hi {first name},

Thanks for your interest in Groundwork. It doesn’t look like the right time to start a pilot together, so we won’t keep emailing you about one.

If things change on your side, reply to this email and we’ll pick the conversation back up. You can also see what’s available today at https://groundwork-crm.info/products.

Tyler
Groundwork
contact@groundwork-crm.com
```

## internal_notification

**When:** every application, to Tyler (internal only; reply-to is the applicant).

**Subject:** [TEST] Founding application gwf_0123456789abcdef01234567

```text
New founding customer application gwf_0123456789abcdef01234567.
Status: In the Groundwork CRM (new client), opportunity opp_….

Follow-up: Tyler owns demos and customer conversations. Review the application and set the stage in the CRM.

Name: {first} {last}
Work email: {email}
…: every application field, first/latest touch, consent version
```

## held_alert

**When:** an application could not be delivered to the CRM. To contact@. No applicant details.

**Subject:** Action needed: founding application gwh_0123456789abcdef01234567 is held

```text
A founding customer application (reference gwh_0123456789abcdef01234567) could not be delivered to the Groundwork CRM.
Reason: unavailable (HTTP 503).
Applications currently held: 1.

Nothing is lost. The application is saved on the website and is retried on the next delivery run.
See docs/founding/RUNBOOK.md for how to fix the CRM connection and retry.
```

