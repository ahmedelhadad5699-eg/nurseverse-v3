# Competency provenance — what an instructor sees and why

A score on its own is not usable in a school. Every competency row the student
syncs now carries where it came from, and the instructor view shows that next to
the number.

## Columns on `public.competency_records`

Added in `db/schema-v4.5-provenance.sql` (additive, nullable):

| column | meaning |
| --- | --- |
| `source` | what produced the evidence: `exam`, `question`, `skill`, `simulation`, `hospital`, `lesson` |
| `source_id` | the item that produced it: quiz set ids (comma separated), skill id, scenario id or shift id |
| `last_evidence_at` | when the newest evidence behind the score was recorded |

The student writes these from their own device through the authenticated path,
so `student_id` is always the signed-in user and no client can write a row for
somebody else.

## What the instructor view renders

For each record of each student in the cohort:

- competency title (resolved from the competency definitions, never the raw id)
- score as a percentage, and how many evidence items are behind it
- the date of the newest evidence (`last_evidence_at`, falling back to
  `updated_at` for rows written before this migration)
- `source · source_id`
- the assignment it came from, when one matches: the assignment's title and due
  date

Assignment matching: a scenario or skill assignment matches when its `item_id`
equals the record's `source_id`; a quiz assignment matches when its `item_id`
appears in the record's comma-separated `source_id` list.

## Quiz assignments

`db/schema-v4.6-quiz-assignments.sql` widens the `assignments.item_kind` check to
`('scenario', 'skill', 'quiz')`. The instructor screen offers a search field over
the quiz sets instead of a chip list, because the catalog holds far too many sets
to list.

## Honest limits

- A record written before v4.5 has no `source`/`source_id`; the view says
  `evidence · —` rather than inventing a source.
- `last_evidence_at` comes from the client clock. It is a useful date, not a
  server-attested one.
- The evidence itself (which questions, which answers) stays on the student's
  device; the server holds the aggregate row only.
