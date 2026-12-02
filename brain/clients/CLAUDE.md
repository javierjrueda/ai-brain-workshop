# clients/

One folder per client, named with a short slug (`acme`, `blue-bakery`).
Each client folder has an entry point, `CLAUDE.md`, that says what the client
is and which files to read next.

## What lives here
- Briefs, scope, deliverables, timelines, creative direction
- Meeting notes about the work (link to the summary in `../meetings/`)
- The day-to-day contact's **name and role**

## What does NOT live here
- Prices, invoices, contracts, contact emails and phone numbers → `../personal/clients/<slug>.md`
- Leave a breadcrumb line where you moved something:
  `> Private details: see personal/clients/<slug>.md`

To add a client, copy `example-client/` and rename it.
