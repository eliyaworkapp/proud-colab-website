# Proud Co Lab Website

Public marketing site for Proud Co Lab and the Human Intelligence Amplifier education offering. Captures interest from visitors through on-site forms.

## Language

### Site locale

**Site locale**:
The language a visitor is browsing in (`en` or `fr`), reflected in the URL prefix (e.g. `/en/about`, `/fr/about`).
_Avoid_: Language code (too generic), i18n (implementation term)

**Localized content**:
The visitor-facing copy for a given site locale.
_Avoid_: Translation file, message catalog

**Locale preference**:
How the site picks a locale when none is in the URL — browser `Accept-Language`, with English as fallback.
_Avoid_: Language detection (too vague)

### Form submissions

**Form submission**:
A visitor completing one of the site's lead-capture forms (Contact, Talent waitlist, or Organisation waitlist).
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

### Mailchimp

**Audience**:
The single Mailchimp audience that holds every website form submission.
_Avoid_: List (Mailchimp UI may say "Audience" or legacy "list" — treat them as the same container here)

**Submission tag**:
A Mailchimp tag on a subscriber that records which form they used: contact inquiry, talent waitlist, or organisation waitlist. A person may carry more than one tag over time.
_Avoid_: Segment (segments are built from tags and fields; tags are the source of truth we set on submit)

Canonical tag values: `contact-inquiry`, `talent-waitlist`, `organisation-waitlist`.

**Subscriber merge field**:
Audience column storing an answer from a form (name, message, country, etc.). Only fields relevant to that submission are set; others stay empty.
_Avoid_: Custom field (Mailchimp UI wording), property

Canonical merge tags: `FNAME`, `LNAME`, `MESSAGE`, `REASON`, `COUNTRY`, `ORGNAME`, `ROLE`, `ORGSIZE`, `CHALLENGE`.

**Contact name**:
Split on the first space into `FNAME` and `LNAME`; a single-word name uses `FNAME` only.

**Subscription status**:
On submit, the subscriber is added as **Subscribed** (single opt-in). No Mailchimp confirmation email before they count as subscribed.
_Avoid_: Pending (that is double opt-in)

## Flagged ambiguities

(none yet)
