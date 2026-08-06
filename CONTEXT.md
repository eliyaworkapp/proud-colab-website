# Proud Co Lab Website

Public marketing site for Proud Co Lab and the Human Intelligence Amplifier education offering. Captures interest from visitors through on-site forms.

## Language

### Form submissions

**Form submission**:
A visitor completing one of the site's lead-capture forms (Contact, Talent waitlist, Organisation waitlist, landing waitlist, or Rise Up Proud conference signup).
_Avoid_: Signup, lead (unless speaking about marketing ops generally)

**Contact inquiry**:
A submission from the landing-page Contact form (name, email, message). Stored in Mailchimp like other submissions, distinguished by audience tagging.
_Avoid_: Support ticket, help request

**Talent waitlist signup**:
A submission from the education Talent waitlist form (individual seeking the HI Amplifier programme).
_Avoid_: Talent application, enrollment

**Organisation waitlist signup**:
A submission from the education organisations waitlist form (organisation reserving a cohort place).
_Avoid_: Organisation application, B2B lead

**Rise Up Proud conference signup**:
A submission from the Rise Up Proud conference signup page (`/rise-up-proud`). Tag: `rise-up-proud-signup`. Marketing opt-in also applies tag `newsletter-opt-in`. After a successful Mailchimp save, Resend sends a confirmation email (signup still succeeds if the email fails).
_Avoid_: Event registration (too generic), webinar signup

### Resend

**Confirmation email**:
Transactional email sent via Resend when someone completes the Rise Up Proud signup. Uses `RESEND_API_KEY` and `RESEND_FROM_EMAIL`. Separate from Mailchimp marketing.
_Avoid_: Newsletter, campaign (those stay in Mailchimp)

### Mailchimp

**Audience**:
The single Mailchimp audience that holds every website form submission.
_Avoid_: List (Mailchimp UI may say "Audience" or legacy "list" — treat them as the same container here)

**Submission tag**:
A Mailchimp tag on a subscriber that records which form they used: contact inquiry, talent waitlist, organisation waitlist, landing waitlist, or Rise Up Proud conference signup. A person may carry more than one tag over time.
_Avoid_: Segment (segments are built from tags and fields; tags are the source of truth we set on submit)

Canonical tag values: `contact-inquiry`, `talent-waitlist`, `organisation-waitlist`, `landing-waitlist`, `rise-up-proud-signup`. Optional marketing tag: `newsletter-opt-in` (only when the visitor opts into newsletter/marketing on the Rise Up Proud form).

**Subscriber merge field**:
Audience column storing an answer from a form (name, message, country, etc.). Only fields relevant to that submission are set; others stay empty.
_Avoid_: Custom field (Mailchimp UI wording), property

Canonical merge tags: `FNAME`, `LNAME`, `MESSAGE` (MERGE3), `REASON` (MERGE4), `COUNTRY` (MERGE5), `ORGNAME` (MERGE6), `ROLE` (MERGE7), `ORGSIZE` (MERGE8), `CHALLENGE` (MERGE9), `INTEREST_TRACK` (MERGE11), `HEAR_ABOUT` (MERGE12), `LINKEDIN` (MERGE13), `PHOTO_CONSENT` (MERGE14).

**Contact name**:
Split on the first space into `FNAME` and `LNAME`; a single-word name uses `FNAME` only.

**Subscription status**:
On submit, the subscriber is added as **Subscribed** (single opt-in). No Mailchimp confirmation email before they count as subscribed. Marketing campaigns should be segmented to `newsletter-opt-in` so conference attendees who declined marketing are not emailed promotional content.
_Avoid_: Pending (that is double opt-in)

## Flagged ambiguities

(none yet)
